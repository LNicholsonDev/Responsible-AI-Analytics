from pathlib import Path
import pandas as pd

DATA_DIR = Path("data")

input_file = DATA_DIR / "youtube_recommendations_final_400.csv"
output_file = DATA_DIR / "youtube_recommendations_coded.csv"

df = pd.read_csv(input_file)

print("Rows:", len(df))
print("Unique videos:", df["video_id"].nunique())
print("Columns:", df.columns.tolist())

# Add analysis columns
df["category"] = ""
df["relevance"] = ""
df["reg_domain"] = ""
df["notes"] = ""

df.to_csv(output_file, index=False)

print(f"\nCreated: {output_file}")