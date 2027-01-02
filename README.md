# 📅 Calendar

[![Coverage Status](https://coveralls.io/repos/github/jpvmrcd/calendar/badge.svg?branch=main)](https://coveralls.io/github/jpvmrcd/calendar?branch=main)

A lightweight JavaScript library for generating simple HTML table calendar.
<table>
  <thead>
    <tr>
      <th>Sun</th>
      <th>Mon</th>
      <th>Tue</th>
      <th>Wed</th>
      <th>Thu</th>
      <th>Fri</th>
      <th>Sat</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td></td>
      <td></td>
      <td>1</td>
      <td>2</td>
      <td>3</td>
      <td>4</td>
      <td>5</td>
    </tr>
    <tr>
      <td>6</td>
      <td>7</td>
      <td>8</td>
      <td>9</td>
      <td>10</td>
      <td>11</td>
      <td>12</td>
    </tr>
    <tr>
      <td>13</td>
      <td>14</td>
      <td>15</td>
      <td>16</td>
      <td>17</td>
      <td>18</td>
      <td>19</td>
    </tr>
    <tr>
      <td>20</td>
      <td>21</td>
      <td>22</td>
      <td>23</td>
      <td>24</td>
      <td>25</td>
      <td>26</td>
    </tr>
    <tr>
      <td>27</td>
      <td>28</td>
      <td>29</td>
      <td>30</td>
      <td></td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>

&nbsp;

## Usage

Using npm:

```console
npm install @jpvmrcd/calendar --save
```
```html
<div id="calendar"></div>
```
```typescript
import { Calendar } from '@jpvmrcd/calendar';

const el = document.getElementById('calendar');
if (el) {
  const cal = new Calendar(el);
  cal.render();
}
```

using CDN:

<!-- x-release-please-start-version -->

```html
<div id="calendar"></div>

<script src="https://unpkg.com/@jpvmrcd/calendar@0.2.6/dist/calendar.min.js"></script>
```

<!-- x-release-please-end -->

> Pin a specific version in production (and optionally add `integrity` and `crossorigin="anonymous"` attributes for Subresource Integrity).

```javascript
var cal = new jpvmrcd.calendar.Calendar(document.getElementById('calendar'));
cal.render();
```

&nbsp;

## Methods

### `render(year?: number, month?: number): void`

Generates a calendar based on `year` and `month` arguments. Each argument defaults independently to the current local year or month when omitted or `undefined`. Throws a `RangeError` if the resulting date or week options (`dayNames`, `startDay`) are invalid, or an `Error` if `element` is null.

#### Parameters

| Name  | Type     | Description                                                                       |
| ----- | -------- | --------------------------------------------------------------------------------- |
| year  | `number` | A number corresponding the year to be rendered.                                   |
| month | `number` | A zero based number corresponding the month to be rendered (zero is first month). |

&nbsp;

## Properties

| Name    | Type                                | Description                                    |
| ------- | ----------------------------------- | ---------------------------------------------- |
| options | [CalendarOptions](#calendaroptions) | The rendering options for the calendar.        |
| month   | `number \| undefined`               | The zero based month of the rendered calendar. |
| year    | `number \| undefined`               | The full year of the rendered calendar.        |
| element | `HTMLElement`                       | The parent HTML element of the calendar.       |

&nbsp;

## Types

### `CalendarOptions`

| Name               | Type                                                             | Description                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| dayNames           | `[string, string, string, string, string, string, string]`       | Sets the days of the week (7-element tuple). Should start from Sunday.                                                                             |
| startDay?          | `string`                                                         | Sets the start day of the week. Any provided value (including `""`) must match one of the values defined in `dayNames`. Defaults to `dayNames[0]`. |
| onHeaderCellAdded? | (arg: [`OnHeaderCellAddedArgs`](#onheadercelladdedargs)) => void | Event triggered on every calendar header cell (`th`) added to the calendar.                                                                        |
| onCellAdded?       | (arg: [`OnCellAddedArgs`](#oncelladdedargs)) => void             | Event triggered on every calendar cell added to the calendar.                                                                                      |
| onDateClicked?     | (arg: [`OnDateClickedArgs`](#ondateclickedargs)) => void         | Event triggered on every calendar date cell click.                                                                                                 |

### `OnHeaderCellAddedArgs`

| Name | Type                   | Description                   |
| ---- | ---------------------- | ----------------------------- |
| th   | `HTMLTableCellElement` | Current `th` being rendered.  |
| day  | `string`               | Day label of the header cell. |

### `OnCellAddedArgs`

| Name          | Type                   | Description                                    |
| ------------- | ---------------------- | ---------------------------------------------- |
| td            | `HTMLTableCellElement` | Current `td` being rendered.                   |
| dateISOString | `string`               | ISO formatted date of the cell being rendered. |

### `OnDateClickedArgs`

| Name          | Type     | Description                         |
| ------------- | -------- | ----------------------------------- |
| event         | `Event`  | The `Event` triggered.              |
| dateISOString | `string` | ISO formatted date of cell clicked. |

&nbsp;

## Examples

### Render calendar for the current month year.

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.render();
```

### Calendar properties

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.render(2021, 0);

console.log(cal.month);
> 0

console.log(cal.year);
> 2021

console.log(cal.element);
> <div id="calendar">...</div>
```

### Render calendar with custom `options.dayNames`

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.options.dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
cal.render();
```

### Render calendar with `options.startDay`

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.options.startDay = 'Mon';
cal.render();
```

### Render calendar with `options.dayNames` and `options.startDay`

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.options.dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
cal.options.startDay = 'Tu';
cal.render();
```

### Change rendered calendar

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.render(2021, 0);

// renders calendar for February 2021
cal.render(cal.year, cal.month! + 1);

// renders calendar for January 2021
cal.render(cal.year, cal.month! - 1);
```

### Render calendar with customized header cells using `options.onHeaderCellAdded`

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.options.onHeaderCellAdded = (args: OnHeaderCellAddedArgs) => {
  const span = document.createElement('span');
  span.textContent = args.day;
  args.th.appendChild(span);
};
cal.render();
```

### Render calendar with customized cells using `options.onCellAdded`

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.options.onCellAdded = (args: OnCellAddedArgs) => {
  const div = document.createElement('div');
  div.textContent = String(Number(args.dateISOString.split('-')[2]));
  args.td.appendChild(div);
};
cal.render();
```

### Render calendar with `options.onDateClicked`

```typescript
const cal = new Calendar(document.getElementById('calendar')!);
cal.options.onDateClicked = (args: OnDateClickedArgs) => {
  console.log(args);
  // > {event: MouseEvent, dateISOString: "YYYY-MM-DD"}
};
cal.render();
```
