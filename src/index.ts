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

const padLeft = (num: number) => (num > 9 ? '' : '0') + num.toString();

const formatISOYear = (year: number) => {
  if (year >= 0 && year <= 9999) {
    return String(year).padStart(4, '0');
  }
  return `${year < 0 ? '-' : '+'}${String(Math.abs(year)).padStart(6, '0')}`;
};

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

    const { dayNames, startDay, onHeaderCellAdded, onCellAdded, onDateClicked } = this.options;
    if (!Array.isArray(dayNames) || dayNames.length !== 7) {
      throw new RangeError('options.dayNames must be an array of 7 strings.');
    }

    let startDayIndex = 0;

    if (startDay != null) {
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

    const targetYear = Number(year ?? todayYear);
    const targetMonth = Number(month ?? todayMonth);
    // Use UTC + setUTCFullYear to preserve years 0–99 and avoid timezone/DST day-boundary shifts.
    const date = new Date(0);
    date.setUTCFullYear(targetYear, targetMonth, 1);
    const resolvedYear = date.getUTCFullYear();
    const resolvedMonth = date.getUTCMonth();
    const monthEnd = new Date(0);
    monthEnd.setUTCFullYear(resolvedYear, resolvedMonth + 1, 0);
    const lastDateOfMonth = monthEnd.getUTCDate();

    if (Number.isNaN(date.getTime()) || Number.isNaN(lastDateOfMonth)) {
      throw new RangeError(`Invalid date: year=${targetYear}, month=${targetMonth}.`);
    }

    const prevYear = this.year;
    const prevMonth = this.month;
    this.year = resolvedYear;
    this.month = resolvedMonth;

    try {
      const doc = this.element.ownerDocument ?? document;
      const table = doc.createElement('table');
      const tableHead = doc.createElement('thead');
      table.appendChild(tableHead);

      const thr = doc.createElement('tr');
      tableHead.appendChild(thr);

      const firstDayOfMonth = (date.getUTCDay() - startDayIndex + 7) % 7;
      const headerCallback =
        typeof onHeaderCellAdded === 'function' ? onHeaderCellAdded : undefined;

      for (let i = 0; i < 7; i++) {
        const th = doc.createElement('th');
        const dayLabel = dayNames[(startDayIndex + i) % 7];

        if (headerCallback) {
          headerCallback({ th, day: dayLabel });
        } else {
          th.textContent = dayLabel;
        }

        thr.appendChild(th);
      }

      const tableBody = doc.createElement('tbody');

      if (typeof onDateClicked === 'function') {
        const onTableBodyClick = (e: Event) => {
          const target = e.target as Element | null;
          if (typeof target?.closest !== 'function') {
            return;
          }
          const el = target.closest('[data-date]');
          const dateISOString = el && tableBody.contains(el) ? el.getAttribute('data-date') : null;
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
      const yearMonthPrefix = `${formatISOYear(resolvedYear)}-${padLeft(resolvedMonth + 1)}-`;
      const cellCallback = typeof onCellAdded === 'function' ? onCellAdded : undefined;

      const appendCell = (td: HTMLTableCellElement, dayOfMonth: number) => {
        const isoDate = `${yearMonthPrefix}${padLeft(dayOfMonth)}`;
        td.dataset.date = isoDate;
        if (isCurrentMonth && dayOfMonth === todayDate) {
          td.classList.add('today');
        }

        if (cellCallback) {
          cellCallback({ td, dateISOString: isoDate });
        } else {
          td.textContent = dayOfMonth.toString();
        }
      };

      do {
        const tr = doc.createElement('tr');

        for (let i = 0; i < 7; i++) {
          const td = doc.createElement('td');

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

      table.appendChild(tableBody);
      this.element.replaceChildren(table);
    } catch (error) {
      this.year = prevYear;
      this.month = prevMonth;
      throw error;
    }
  }
}
