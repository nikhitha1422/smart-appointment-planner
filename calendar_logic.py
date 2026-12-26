import calendar

def check_appointment(year, month, date):
    weekday_number = calendar.weekday(year, month, date)
    weekday_name = calendar.day_name[weekday_number]

    if weekday_number < 5:
        status = "open"
    else:
        status = "closed"

    return weekday_name, status