import { afterEach, expect, test, vi } from 'vitest';
import {
  Calendar,
  type CalendarOptions,
  type OnCellAddedArgs,
  type OnHeaderCellAddedArgs,
} from '../src/index';

afterEach(() => {
  vi.useRealTimers();
});

test('null element should throw error', () => {
  expect(() => new Calendar(null as unknown as HTMLElement).render()).toThrow('element is null');
});

test('render without args should render current calendar', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2021, 4, 12));

  const calendar = new Calendar(document.createElement('div'));
  calendar.render();
  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('render January 1900 should render correct calendar', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render(1900, 0);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('render December 2200 should render correct calendar', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render(2200, 11);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.dayNames should reflect on calendar', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.startDay that does not match any dayNames should throw an error', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Sunday';

  expect(() => calendar.render(2021, 5)).toThrow(
    "startDay [Sunday] must be one of options.dayNames's values [Sun,Mon,Tue,Wed,Thu,Fri,Sat].",
  );
});

test('setting options.startDay to Mon should render a calendar that starts on a Monday', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Mon';
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.startDay to Tue should render a calendar that starts on a Tuesday', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Tue';
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.startDay to Wed should render a calendar that starts on a Wednesday', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Wed';
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.startDay to Thu should render a calendar that starts on a Thursday', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Thu';
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.startDay to Fri should render a calendar that starts on a Friday', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Fri';
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.startDay to Sat should render a calendar that starts on a Saturday', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Sat';
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting options.startDay to Sun should render a calendar that starts on a Sunday', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = 'Sun';
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('calling render again should update the calendar rendered', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render(2021, 5);
  calendar.render(2021, 6);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('calling onHeaderCellAdded to update rendered cell should reflect on actual rendered calendar', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.onHeaderCellAdded = (arg: OnHeaderCellAddedArgs) => {
    arg.th.innerHTML = `<div>${arg.day}</div>`;
  };
  calendar.render(2024, 10);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting onHeaderCellAdded to invalid type should render default calendar', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.onHeaderCellAdded =
    'test' as unknown as typeof calendar.options.onHeaderCellAdded;
  calendar.render(2024, 10);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('calling onCellAdded to update rendered cell should reflect on actual rendered calendar', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.onCellAdded = (arg: OnCellAddedArgs) => {
    arg.td.innerHTML = `<div>${+arg.dateISOString.substring(8, 10)}</div>`;
  };
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting onCellAdded to invalid type should render default calendar', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.onCellAdded = 'test' as unknown as typeof calendar.options.onCellAdded;
  calendar.render(2021, 5);

  expect(calendar.element.outerHTML).toMatchSnapshot();
});

test('setting onDateClicked with a valid function should attach a click event to td with date', () => {
  const calendar = new Calendar(document.createElement('div'));
  const mockCallback = vi.fn((x) => x);
  calendar.options.onDateClicked = mockCallback;
  calendar.render(2021, 5);
  calendar.element.querySelector<HTMLTableCellElement>('td[data-date="2021-06-01"]')?.click();

  expect(mockCallback.mock.calls.length).toBe(1);
});

test('render should throw RangeError for invalid or out-of-range dates', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render(2021, 5);

  expect(() => calendar.render(Number.NaN, 0)).toThrow(RangeError);
  expect(calendar.year).toBe(2021);
  expect(calendar.month).toBe(5);
  expect(calendar.element.querySelector('td[data-date="2021-06-01"]')).not.toBeNull();
  expect(() => calendar.render(Number.POSITIVE_INFINITY, 0)).toThrow(RangeError);
  expect(() => calendar.render(2025, Number.NaN)).toThrow(RangeError);
  expect(() => calendar.render(2025, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  expect(() => calendar.render(1e9, 0)).toThrow(RangeError);
  expect(() => calendar.render(275760, 8)).toThrow(RangeError);
});

test('render should throw RangeError when options.dayNames does not have 7 entries', () => {
  const calendar = new Calendar(document.createElement('div'));

  calendar.options.dayNames = [
    'Sun',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
  ] as unknown as CalendarOptions['dayNames'];
  expect(() => calendar.render(2021, 5)).toThrow(RangeError);

  calendar.options.dayNames = [
    'Sun',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Extra',
  ] as unknown as CalendarOptions['dayNames'];
  expect(() => calendar.render(2021, 5)).toThrow(RangeError);

  calendar.options.dayNames = null as unknown as CalendarOptions['dayNames'];
  expect(() => calendar.render(2021, 5)).toThrow(RangeError);
});

test('setting options.startDay to empty string should validate against dayNames', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = '';

  expect(() => calendar.render(2021, 5)).toThrow(RangeError);
  expect(() => calendar.render(2021, 5)).toThrow(
    "startDay [] must be one of options.dayNames's values [Sun,Mon,Tue,Wed,Thu,Fri,Sat].",
  );
});

test('render with partial arguments should default year and month independently', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2021, 4, 12));

  const calendar = new Calendar(document.createElement('div'));
  calendar.render(2025);
  expect(calendar.year).toBe(2025);
  expect(calendar.month).toBe(4);
  expect(calendar.element.querySelector('td[data-date="2025-05-01"]')).not.toBeNull();
  expect(calendar.element.querySelector('.today')).toBeNull();

  calendar.render(undefined, 0);
  expect(calendar.year).toBe(2021);
  expect(calendar.month).toBe(0);
  expect(calendar.element.querySelector('td[data-date="2021-01-01"]')).not.toBeNull();
  expect(calendar.element.querySelector('.today')).toBeNull();
});

test('clicking empty padding td should not call onDateClicked', () => {
  const calendar = new Calendar(document.createElement('div'));
  const mockCallback = vi.fn();
  calendar.options.onDateClicked = mockCallback;
  calendar.render(2021, 5);

  const emptyTd = calendar.element.querySelector('td:not([data-date])');
  expect(emptyTd).not.toBeNull();
  (emptyTd as HTMLTableCellElement).click();

  expect(mockCallback).not.toHaveBeenCalled();
});

test('clicking empty padding td inside ancestor with data-date should not call onDateClicked', () => {
  const wrapper = document.createElement('div');
  wrapper.dataset.date = '1999-01-01';
  const container = document.createElement('div');
  wrapper.appendChild(container);

  const calendar = new Calendar(container);
  const mockCallback = vi.fn();
  calendar.options.onDateClicked = mockCallback;
  calendar.render(2021, 5);

  const emptyTd = calendar.element.querySelector('td:not([data-date])');
  expect(emptyTd).not.toBeNull();
  (emptyTd as HTMLTableCellElement).click();

  expect(mockCallback).not.toHaveBeenCalled();
});

test('dispatching click on a Text node inside tbody should not throw or call onDateClicked', () => {
  const calendar = new Calendar(document.createElement('div'));
  const mockCallback = vi.fn();
  calendar.options.onDateClicked = mockCallback;
  calendar.render(2021, 5);

  const tbody = calendar.element.querySelector('tbody');
  expect(tbody).not.toBeNull();
  const textNode = document.createTextNode('x');
  tbody?.appendChild(textNode);

  expect(() => textNode.dispatchEvent(new Event('click', { bubbles: true }))).not.toThrow();
  expect(mockCallback).not.toHaveBeenCalled();
});

test('clicking a child element inside a date td should call onDateClicked with its date', () => {
  const calendar = new Calendar(document.createElement('div'));
  const mockCallback = vi.fn();
  calendar.options.onCellAdded = (arg: OnCellAddedArgs) => {
    const span = document.createElement('span');
    span.textContent = arg.dateISOString.slice(8, 10);
    arg.td.appendChild(span);
  };
  calendar.options.onDateClicked = mockCallback;
  calendar.render(2021, 5);

  const span = calendar.element.querySelector('td[data-date="2021-06-01"] span');
  expect(span).not.toBeNull();
  (span as HTMLElement).click();

  expect(mockCallback).toHaveBeenCalledTimes(1);
  expect(mockCallback).toHaveBeenCalledWith(
    expect.objectContaining({ dateISOString: '2021-06-01' }),
  );
});

test('setting onDateClicked to invalid type should render cleanly without throwing on click', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.onDateClicked = 'test' as unknown as CalendarOptions['onDateClicked'];
  calendar.render(2021, 5);

  expect(() =>
    calendar.element.querySelector<HTMLTableCellElement>('td[data-date="2021-06-01"]')?.click(),
  ).not.toThrow();
});

test('today highlight matches by year, month, and day regardless of time of day', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2021, 4, 12, 23, 59, 59, 999));

  const calendar = new Calendar(document.createElement('div'));
  calendar.render(2021, 4);
  const todayCells = calendar.element.querySelectorAll('.today');
  expect(todayCells).toHaveLength(1);
  expect((todayCells[0] as HTMLElement).dataset.date).toBe('2021-05-12');

  calendar.render(2021, 5);
  expect(calendar.element.querySelectorAll('.today')).toHaveLength(0);

  calendar.render(2022, 4);
  expect(calendar.element.querySelectorAll('.today')).toHaveLength(0);
});

test('navigating back and forward across year 100 preserves the century', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render(100, -1);
  expect(calendar.year).toBe(99);
  expect(calendar.month).toBe(11);

  calendar.render(calendar.year, (calendar.month ?? 0) + 1);
  expect(calendar.year).toBe(100);
  expect(calendar.month).toBe(0);
  expect(calendar.element.querySelector('td[data-date="0100-01-01"]')).not.toBeNull();
});

test('directly rendering February of year zero includes its leap day', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render(0, 1);

  expect(calendar.year).toBe(0);
  expect(calendar.month).toBe(1);
  expect(calendar.element.querySelector('td[data-date="0000-02-29"]')).not.toBeNull();
  expect(calendar.element.querySelectorAll('td[data-date]')).toHaveLength(29);
  const firstRowCells = Array.from(calendar.element.querySelectorAll('tbody tr:first-child td'));
  expect(firstRowCells[2]?.getAttribute('data-date')).toBe('0000-02-01');
});

test('render computes December 1994 end date correctly in Pacific/Kiritimati timezone', () => {
  const prevTz = process.env.TZ ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  process.env.TZ = 'Pacific/Kiritimati';
  try {
    expect(new Date(1994, 12, 0).getDate()).toBe(1);
    const calendar = new Calendar(document.createElement('div'));
    calendar.render(1994, 11);

    expect(calendar.year).toBe(1994);
    expect(calendar.month).toBe(11);
    expect(calendar.element.querySelector('td[data-date="1994-12-31"]')).not.toBeNull();
    expect(calendar.element.querySelectorAll('td[data-date]')).toHaveLength(31);
    const firstRowCells = Array.from(calendar.element.querySelectorAll('tbody tr:first-child td'));
    expect(firstRowCells[4]?.getAttribute('data-date')).toBe('1994-12-01');
  } finally {
    process.env.TZ = prevTz;
  }
});

test('render computes last day of month without remapping year 0..99 via month underflow', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render(100, -1199);

  expect(calendar.year).toBe(0);
  expect(calendar.month).toBe(1);
  expect(calendar.element.querySelector('td[data-date="0000-02-29"]')).not.toBeNull();
  expect(calendar.element.querySelectorAll('td[data-date]')).toHaveLength(29);
});

test('formats dateISOString and data-date with 4-digit years at 0999 and 9999 boundaries', () => {
  const calendar = new Calendar(document.createElement('div'));
  let dates: string[] = [];
  const onDateClicked = vi.fn();
  calendar.options.onCellAdded = ({ dateISOString }) => dates.push(dateISOString);
  calendar.options.onDateClicked = onDateClicked;

  calendar.render(999, 0);
  expect(calendar.year).toBe(999);
  expect(calendar.month).toBe(0);
  expect(dates).toHaveLength(31);
  expect(dates[0]).toBe('0999-01-01');
  expect(dates[30]).toBe('0999-01-31');
  expect(new Date(dates[0]).toISOString()).toBe('0999-01-01T00:00:00.000Z');
  expect(calendar.element.querySelector('td[data-date="0999-01-31"]')).not.toBeNull();

  const firstCell = calendar.element.querySelector<HTMLTableCellElement>(
    'td[data-date="0999-01-01"]',
  );
  expect(firstCell).not.toBeNull();
  firstCell?.click();
  expect(onDateClicked).toHaveBeenCalledWith(
    expect.objectContaining({ dateISOString: '0999-01-01' }),
  );

  dates = [];
  onDateClicked.mockClear();
  calendar.render(9999, 11);
  expect(calendar.year).toBe(9999);
  expect(calendar.month).toBe(11);
  expect(dates).toHaveLength(31);
  expect(dates[0]).toBe('9999-12-01');
  expect(dates[30]).toBe('9999-12-31');
  expect(new Date(dates[30]).toISOString()).toBe('9999-12-31T00:00:00.000Z');
  expect(calendar.element.querySelector('td[data-date="9999-12-31"]')).not.toBeNull();
});

test('formats dateISOString and data-date with signed 6-digit expanded years outside 0000-9999', () => {
  const calendar = new Calendar(document.createElement('div'));
  let dates: string[] = [];
  const onDateClicked = vi.fn();
  calendar.options.onCellAdded = ({ dateISOString }) => dates.push(dateISOString);
  calendar.options.onDateClicked = onDateClicked;

  calendar.render(10000, 0);
  expect(calendar.year).toBe(10000);
  expect(dates).toHaveLength(31);
  expect(dates[0]).toBe('+010000-01-01');
  expect(dates[30]).toBe('+010000-01-31');
  expect(new Date(dates[0]).toISOString()).toBe('+010000-01-01T00:00:00.000Z');

  const positiveCell = calendar.element.querySelector<HTMLTableCellElement>(
    'td[data-date="+010000-01-01"]',
  );
  expect(positiveCell).not.toBeNull();
  positiveCell?.click();
  expect(onDateClicked).toHaveBeenCalledWith(
    expect.objectContaining({ dateISOString: '+010000-01-01' }),
  );

  dates = [];
  onDateClicked.mockClear();
  calendar.render(-1, 0);
  expect(calendar.year).toBe(-1);
  expect(dates).toHaveLength(31);
  expect(dates[0]).toBe('-000001-01-01');
  expect(dates[30]).toBe('-000001-01-31');
  expect(new Date(dates[0]).toISOString()).toBe('-000001-01-01T00:00:00.000Z');

  const negativeCell = calendar.element.querySelector<HTMLTableCellElement>(
    'td[data-date="-000001-01-01"]',
  );
  expect(negativeCell).not.toBeNull();
  negativeCell?.click();
  expect(onDateClicked).toHaveBeenCalledWith(
    expect.objectContaining({ dateISOString: '-000001-01-01' }),
  );
});

test('render coerces numeric-string year and month arguments', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.render('2021' as unknown as number, '1' as unknown as number);

  expect(calendar.year).toBe(2021);
  expect(calendar.month).toBe(1);
  expect(calendar.element.querySelector('td[data-date="2021-02-28"]')).not.toBeNull();
  expect(calendar.element.querySelector('td[data-date="2021-02-29"]')).toBeNull();
  expect(calendar.element.querySelectorAll('td[data-date]')).toHaveLength(28);
});

test('setting options.startDay to null treats it as unset', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.startDay = null as unknown as string;
  calendar.render(2021, 5);

  expect(calendar.element.querySelector('th')?.textContent).toBe('Sun');
});

test('today highlight works on midnight-DST transition months', () => {
  const prevTz = process.env.TZ ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  process.env.TZ = 'America/Asuncion';
  try {
    expect(new Date(2023, 9, 1).getHours()).toBe(1);
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2023, 9, 15));

    const calendar = new Calendar(document.createElement('div'));
    calendar.render(2023, 9);
    const todayCells = calendar.element.querySelectorAll('.today');
    expect(todayCells).toHaveLength(1);
    expect((todayCells[0] as HTMLElement).dataset.date).toBe('2023-10-15');
  } finally {
    vi.useRealTimers();
    process.env.TZ = prevTz;
  }
});

test('clicking a non-HTML SVG element inside tbody reads data-date via getAttribute', () => {
  const calendar = new Calendar(document.createElement('div'));
  const mockCallback = vi.fn();
  calendar.options.onCellAdded = (arg: OnCellAddedArgs) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arg.td.appendChild(svg);
  };
  calendar.options.onDateClicked = mockCallback;
  calendar.render(2021, 5);

  const svgChild = calendar.element.querySelector('td[data-date="2021-06-01"] svg');
  expect(svgChild).not.toBeNull();
  svgChild?.dispatchEvent(new Event('click', { bubbles: true }));
  expect(mockCallback).toHaveBeenCalledTimes(1);
  expect(mockCallback).toHaveBeenCalledWith(
    expect.objectContaining({ dateISOString: '2021-06-01' }),
  );

  const tbody = calendar.element.querySelector('tbody');
  const standaloneSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  standaloneSvg.setAttribute('data-date', '2021-06-02');
  tbody?.appendChild(standaloneSvg);
  standaloneSvg.dispatchEvent(new Event('click', { bubbles: true }));
  expect(mockCallback).toHaveBeenCalledTimes(2);
  expect(mockCallback).toHaveBeenLastCalledWith(
    expect.objectContaining({ dateISOString: '2021-06-02' }),
  );
});

test('render restores year and month if callbacks or DOM replacement throw', () => {
  const calendar = new Calendar(document.createElement('div'));
  calendar.options.onHeaderCellAdded = () => {
    expect(calendar.year).toBe(2022);
    expect(calendar.month).toBe(0);
    throw new Error('first boom');
  };
  expect(() => calendar.render(2022, 0)).toThrow('first boom');
  expect(calendar.year).toBeUndefined();
  expect(calendar.month).toBeUndefined();
  expect(calendar.element.children).toHaveLength(0);

  calendar.options.onHeaderCellAdded = undefined;
  calendar.render(2021, 5);

  calendar.options.onHeaderCellAdded = () => {
    expect(calendar.year).toBe(2022);
    expect(calendar.month).toBe(0);
    throw new Error('header boom');
  };
  expect(() => calendar.render(2022, 0)).toThrow('header boom');
  expect(calendar.year).toBe(2021);
  expect(calendar.month).toBe(5);
  expect(calendar.element.querySelector('td[data-date="2021-06-01"]')).not.toBeNull();

  calendar.options.onHeaderCellAdded = undefined;
  calendar.options.onCellAdded = () => {
    expect(calendar.year).toBe(2022);
    expect(calendar.month).toBe(0);
    throw new Error('cell boom');
  };
  expect(() => calendar.render(2022, 0)).toThrow('cell boom');
  expect(calendar.year).toBe(2021);
  expect(calendar.month).toBe(5);
  expect(calendar.element.querySelector('td[data-date="2021-06-01"]')).not.toBeNull();

  calendar.options.onCellAdded = undefined;
  vi.spyOn(calendar.element, 'replaceChildren').mockImplementationOnce(() => {
    throw new Error('dom boom');
  });
  expect(() => calendar.render(2022, 0)).toThrow('dom boom');
  expect(calendar.year).toBe(2021);
  expect(calendar.month).toBe(5);
  expect(calendar.element.querySelector('td[data-date="2021-06-01"]')).not.toBeNull();
});

test('render creates table elements using element.ownerDocument with fallback to document', () => {
  const otherDoc = document.implementation.createHTMLDocument('child');
  const container = otherDoc.createElement('div');
  const createSpy = vi.spyOn(otherDoc, 'createElement');
  const calendar = new Calendar(container);
  const seenHeaderOwnerDocs = new Set<Document | null>();
  const seenCellOwnerDocs = new Set<Document | null>();
  const onDateClicked = vi.fn();
  calendar.options.onHeaderCellAdded = ({ th }) => {
    seenHeaderOwnerDocs.add(th.ownerDocument);
  };
  calendar.options.onCellAdded = ({ td }) => {
    seenCellOwnerDocs.add(td.ownerDocument);
  };
  calendar.options.onDateClicked = onDateClicked;

  calendar.render(2024, 0);
  expect(seenHeaderOwnerDocs.size).toBe(1);
  expect(seenHeaderOwnerDocs.has(otherDoc)).toBe(true);
  expect(seenCellOwnerDocs.size).toBe(1);
  expect(seenCellOwnerDocs.has(otherDoc)).toBe(true);
  for (const tag of ['table', 'thead', 'tbody', 'tr', 'th', 'td']) {
    expect(createSpy).toHaveBeenCalledWith(tag);
  }
  const firstCell = container.querySelector<HTMLTableCellElement>('td[data-date="2024-01-01"]');
  expect(firstCell).not.toBeNull();
  firstCell?.click();
  expect(onDateClicked).toHaveBeenCalledWith(
    expect.objectContaining({ dateISOString: '2024-01-01' }),
  );

  const replaceChildren = vi.fn();
  const stubElement = { ownerDocument: null, replaceChildren } as unknown as HTMLElement;
  const fallbackCalendar = new Calendar(stubElement);
  fallbackCalendar.render(2024, 0);
  expect(replaceChildren).toHaveBeenCalledTimes(1);
  const renderedTable = replaceChildren.mock.calls[0][0] as HTMLTableElement;
  expect(renderedTable.ownerDocument).toBe(document);
});
