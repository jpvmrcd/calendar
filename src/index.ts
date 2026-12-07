export interface OnHeaderCellAddedArgs {
  th: HTMLTableCellElement;
  day: string;
}

export interface OnCellAddedArgs {
  td: HTMLTableCellElement;
  dateISOString: string;
}

export interface OnDateClickedArgs {
  event: Event;
  dateISOString: string;
}

export interface CalendarOptions {
  onHeaderCellAdded?: (arg: OnHeaderCellAddedArgs) => void;
  onCellAdded?: (arg: OnCellAddedArgs) => void;
  onDateClicked?: (arg: OnDateClickedArgs) => void;
  dayNames: [string, string, string, string, string, string, string];
  startDay?: string;
}

export class Calendar {
  public year: number | undefined;

  public month: number | undefined;

  public element: HTMLElement;

  public options: CalendarOptions = {
    dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  };

  constructor(el: HTMLElement) {
    this.element = el;
  }

  public render(year?: number, month?: number): void {
    if (this.element == null) {
      throw new Error('element is null');
    }
    const table = document.createElement('table');
    const tableHead = document.createElement('thead');
    table.appendChild(tableHead);

    const thr = document.createElement('tr');
    tableHead.appendChild(thr);

    const { dayNames, startDay, onHeaderCellAdded, onCellAdded, onDateClicked } = this.options;
    let startDayIndex = 0;

    if (startDay) {
      startDayIndex = dayNames.indexOf(startDay);

      if (startDayIndex === -1) {
        throw new RangeError(
          `startDay [${startDay}] must be one of options.dayNames's values [${dayNames}].`,
        );
      }
    }

    let date = new Date();
    date.setHours(0, 0, 0, 0);
    const currentTime = date.getTime();

    if (year == null || month == null) {
      date.setDate(1);
    } else {
      date = new Date(year, month, 1);
    }

    const resolvedYear = date.getFullYear();
    const resolvedMonth = date.getMonth();
    this.year = resolvedYear;
    this.month = resolvedMonth;

    const firstDay = date.getDay();
    let firstDayOfMonth: number | undefined;

    const dayNamesWithDayNumber = dayNames.map((day: string, index: number) => ({ day, index }));

    for (let i = 0; i < startDayIndex; i++) {
      const shifted = dayNamesWithDayNumber.shift();
      if (shifted) {
        dayNamesWithDayNumber.push(shifted);
      }
    }

    for (let i = 0; i < dayNamesWithDayNumber.length; i++) {
      const th = document.createElement('th');
      const d = dayNamesWithDayNumber[i];

      if (onHeaderCellAdded && typeof onHeaderCellAdded === 'function') {
        onHeaderCellAdded({ th, day: d.day });
      } else {
        th.appendChild(document.createTextNode(d.day));
      }

      thr.appendChild(th);

      if (firstDay === d.index) {
        firstDayOfMonth = i;
      }
    }

    const tableBody = document.createElement('tbody');

    // remove `closest` when ie11 support stops
    const closest = (elem: Element, s: string): Element | null => {
      const proto = Element.prototype as Element & {
        msMatchesSelector?: (selectors: string) => boolean;
      };
      if (!proto.matches) {
        proto.matches = (proto.msMatchesSelector ||
          proto.webkitMatchesSelector) as Element['matches'];
      }

      let el: Node | null = elem;
      do {
        if (proto.matches.call(el, s)) return el as Element;
        el = el.parentElement || el.parentNode;
      } while (el !== null && el.nodeType === 1);
      return null;
    };

    if (onDateClicked && typeof onDateClicked === 'function') {
      const clickd = (e: Event) => {
        const target = e.target as Element;
        const el = !Element.prototype.closest
          ? closest(target, '[data-date]')
          : target.closest('[data-date]');
        const dateISOString = (el as HTMLElement | null)?.dataset.date;
        if (dateISOString) {
          onDateClicked({ event: e, dateISOString });
        }
      };
      tableBody.addEventListener('click', clickd);
    }

    const lastDateOfMonth = new Date(resolvedYear, resolvedMonth + 1, 0).getDate();
    let shouldContinue = false;
    let shouldPrintNextDay = false;
    let day = date.getDate();

    const padLeft = (num: number) => (num > 9 ? '' : '0') + num.toString();

    const appendCell = (td: HTMLTableCellElement, cellDate: Date) => {
      const dayOfMonth = cellDate.getDate();
      const isoDate = `${resolvedYear}-${padLeft(resolvedMonth + 1)}-${padLeft(dayOfMonth)}`;
      td.dataset.date = isoDate;
      if (currentTime === cellDate.getTime()) {
        td.classList.add('today');
      }

      if (onCellAdded && typeof onCellAdded === 'function') {
        onCellAdded({ td, dateISOString: isoDate });
      } else {
        td.appendChild(document.createTextNode(dayOfMonth.toString()));
      }
    };

    do {
      const tr = document.createElement('tr');

      for (let i = 0; i < 7; i++) {
        const td = document.createElement('td');

        if (shouldPrintNextDay) {
          day += 1;
          date.setDate(day);
          appendCell(td, date);
        } else if (firstDayOfMonth === i && day === 1) {
          shouldPrintNextDay = true;
          appendCell(td, date);
        }

        if (lastDateOfMonth === day) {
          shouldPrintNextDay = false;
        }

        tr.appendChild(td);
      }

      shouldContinue = lastDateOfMonth !== day;
      tableBody.appendChild(tr);
    } while (shouldContinue);

    while (this.element.firstChild) {
      this.element.removeChild(this.element.firstChild);
    }

    table.appendChild(tableBody);
    this.element.appendChild(table);
  }
}
