import { useState } from "react";
import {
  Calendar,
  CalendarList,
  Agenda,
  DateData,
} from "react-native-calendars";

export default function Calendarhome() {
  const [day, setDay] = useState<DateData>();

  return (
    <Calendar
      onDayPress={(day) => {
        setDay(day);
        console.log(day?.dateString);
      }}
      disabledByWeekDays={[6]}
      theme={{
        calendarBackground: "transparent",
        textSectionTitleColor: "cyan",
        dayTextColor: "white",
        monthTextColor: "white",
        arrowColor: "white",
        todayTextColor: "red",
        selectedDayTextColor: "black",
        selectedDayBackgroundColor: "Yellow",
        textDisabledColor: "grey",
      }}
      markedDates={
        day && {
          [day.dateString]: {
            selected: true,
            selectedColor: "yellow",
          },
        }
      }
      minDate={new Date().toDateString()}
      disableAllTouchEventsForDisabledDays={true}
    />
  );
}
