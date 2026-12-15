from calendar import monthrange
from datetime import date


def read_date(prompt: str) -> date:
    while True:
        date_input = input(prompt)
        try:
            return date.fromisoformat(date_input)
        except ValueError:
            print("Please enter a valid date in YYYY-MM-DD format.")


def anniversary_after_year(birth_date: date, year: int) -> date:
    try:
        return birth_date.replace(year=year)
    except ValueError:
        return date(year, birth_date.month, monthrange(year, birth_date.month)[1])


def add_months(source_date: date, months: int) -> date:
    month_index = source_date.year * 12 + source_date.month - 1 + months
    year, month_zero_based = divmod(month_index, 12)
    month = month_zero_based + 1
    day = min(source_date.day, monthrange(year, month)[1])
    return date(year, month, day)


def calculate_age(birth_date: date, current_date: date) -> tuple[int, int, int]:
    if birth_date > current_date:
        raise ValueError("Birth date cannot be in the future.")

    years = current_date.year - birth_date.year
    anniversary = anniversary_after_year(birth_date, current_date.year)

    if anniversary > current_date:
        years -= 1
        anniversary = anniversary_after_year(birth_date, current_date.year - 1)

    months = (current_date.year - anniversary.year) * 12 + current_date.month - anniversary.month
    if current_date.day < anniversary.day:
        months -= 1

    last_anniversary = add_months(anniversary, months)
    days = (current_date - last_anniversary).days
    return years, months, days


def main() -> None:
    today = date.today()

    while True:
        birth_date = read_date("Enter your birth date (YYYY-MM-DD): ")
        if birth_date <= today:
            break
        print("Birth date cannot be in the future..")

    years, months, days = calculate_age(birth_date, today)

    print(f"You are {years} years, {months} months, and {days} days old.")

    next_birthday = anniversary_after_year(birth_date, today.year)
    if next_birthday < today:
        next_birthday = anniversary_after_year(birth_date, today.year + 1)

    if next_birthday == today:
        print("Today is your birthday!")
    else:
        print(
            f"Your upcoming birthday is on {next_birthday.strftime('%A, %d %B %Y')}."
        )


if __name__ == "__main__":
    main()
