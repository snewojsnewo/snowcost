import os
import snowflake.connector
from snowflake.connector import DictCursor

def get_snowflake_connection():
    """Return a live Snowflake connection using env vars."""
    return snowflake.connector.connect(
        user=os.getenv("SNOWFLAKE_USER"),
        password=os.getenv("SNOWFLAKE_PASSWORD"),
        account=os.getenv("SNOWFLAKE_ACCOUNT"),
        warehouse=os.getenv("SNOWFLAKE_WAREHOUSE"),
        database=os.getenv("SNOWFLAKE_DATABASE"),
        schema=os.getenv("SNOWFLAKE_SCHEMA"),
        role=os.getenv("SNOWFLAKE_ROLE", "ACCOUNTADMIN")
    )

def fetch_query_history(start_date, end_date):
    """Fetch query history within date range."""
    conn = get_snowflake_connection()
    try:
        cur = conn.cursor(DictCursor)
        sql = """
        SELECT *
        FROM SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY
        WHERE START_TIME >= %s AND END_TIME <= %s
        ORDER BY START_TIME DESC
        LIMIT 10000
        """
        cur.execute(sql, (start_date, end_date))
        return cur.fetchall()
    finally:
        conn.close()

def fetch_warehouse_history(start_date, end_date):
    """Fetch metering history."""
    conn = get_snowflake_connection()
    try:
        cur = conn.cursor(DictCursor)
        sql = """
        SELECT *
        FROM SNOWFLAKE.ACCOUNT_USAGE.WAREHOUSE_METERING_HISTORY
        WHERE START_TIME >= %s AND END_TIME <= %s
        """
        cur.execute(sql, (start_date, end_date))
        return cur.fetchall()
    finally:
        conn.close()
