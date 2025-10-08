from datetime import datetime


def format_date_time(date: datetime):
    return date.replace(tzinfo=None) if date.tzinfo else date
