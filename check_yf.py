import yfinance as yf
import pandas as pd

try:
    t = yf.Ticker("AAPL")
    # Using earnings_dates property (new in yfinance)
    dates = t.earnings_dates
    print("NEW PROPERTY earnings_dates:")
    print(dates)
    if dates is not None and not dates.empty:
        print("COLUMNS:", dates.columns.tolist())
    else:
        # Fallback to get_earnings_dates
        dates = t.get_earnings_dates(limit=8)
        print("LEGACY get_earnings_dates:")
        print(dates)
        if dates is not None:
            print("COLUMNS:", dates.columns.tolist())
except Exception as e:
    print("ERROR:", e)
