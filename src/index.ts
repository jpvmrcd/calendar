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
    if (!Array.isArray(dayNames) || dayNames.length !== 7) {
      throw new RangeError('options.dayNames must be an array of 7 strings.');
    }

    let startDayIndex = 0;

    if (startDay !== undefined) {
      startDayIndex = dayNames.indexOf(startDay);

      if (startDayIndex === -1) {
        throw new RangeError(
          `startDay [${startDay}] must be one of options.dayNames's values [${dayNames}].`,
        );
      }
    }

    const today = new Date();
    const todayYear = today.getFullYear();
    const todayMonth = today.getMonth();
    const todayDate = today.getDate();

    const targetYear = year ?? todayYear;
    const targetMonth = month ?? todayMonth;
    const date = new Date(targetYear, targetMonth, 1);
    const resolvedYear = date.getFullYear();
    const resolvedMonth = date.getMonth();
    const lastDateOfMonth = new Date(targetYear, targetMonth + 1, 0).getDate();

    if (Number.isNaN(date.getTime()) || Number.isNaN(lastDateOfMonth)) {
      throw new RangeError(`Invalid date: year=${targetYear}, month=${targetMonth}.`);
    }

    this.year = resolvedYear;
    this.month = resolvedMonth;

    const firstDay = date.getDay();
    let firstDayOfMonth: number | undefined;

    const dayNamesWithDayNumber = dayNames.map((day: string, index: number) => ({ day, index }));
    const orderedDayNames = [
      ...dayNamesWithDayNumber.slice(startDayIndex),
      ...dayNamesWithDayNumber.slice(0, startDayIndex),
    ];

    for (let i = 0; i < orderedDayNames.length; i++) {
      const th = document.createElement('th');
      const d = orderedDayNames[i];

      if (typeof onHeaderCellAdded === 'function') {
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

    if (typeof onDateClicked === 'function') {
      const onTableBodyClick = (e: Event) => {
        if (!(e.target instanceof Element)) {
          return;
        }
        const el = e.target.closest<HTMLElement>('[data-date]');
        const dateISOString = el && tableBody.contains(el) ? el.dataset.date : undefined;
        if (dateISOString) {
          onDateClicked({ event: e, dateISOString });
        }
      };
      tableBody.addEventListener('click', onTableBodyClick);
    }

    let shouldContinue = false;
    let shouldPrintNextDay = false;
    let day = 1;
    const isCurrentMonth = resolvedYear === todayYear && resolvedMonth === todayMonth;

    const padLeft = (num: number) => (num > 9 ? '' : '0') + num.toString();

    const appendCell = (td: HTMLTableCellElement, dayOfMonth: number) => {
      const isoDate = `${resolvedYear}-${padLeft(resolvedMonth + 1)}-${padLeft(dayOfMonth)}`;
      td.dataset.date = isoDate;
      if (isCurrentMonth && dayOfMonth === todayDate) {
        td.classList.add('today');
      }

      if (typeof onCellAdded === 'function') {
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
          appendCell(td, day);
        } else if (firstDayOfMonth === i && day === 1) {
          shouldPrintNextDay = true;
          appendCell(td, day);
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
