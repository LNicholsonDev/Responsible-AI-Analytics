from pathlib import Path
import pandas as pd


# -----------------------------
# Settings
# -----------------------------

DATA_DIR = Path("data")
OUTPUT_DIR = Path("data")

TARGET_ROWS = 400


# -----------------------------
# Find batch CSV files
# -----------------------------

files = sorted(DATA_DIR.glob("youtube_batch_*.csv"))

if not files:
    raise FileNotFoundError(
        "No files matching 'youtube_batch_*.csv' were found in the data folder."
    )

print(f"Found {len(files)} batch files:")

for file in files:
    print(f"  - {file.name}")


# -----------------------------
# Read and combine batches
# -----------------------------

frames = []

for batch_number, file in enumerate(files, start=1):
    df = pd.read_csv(file)

    # Preserve original rank from that batch
    df["batch"] = batch_number
    df["batch_rank"] = df["rank"]

    frames.append(df)

combined = pd.concat(frames, ignore_index=True)


# -----------------------------
# Basic validation
# -----------------------------

required_columns = {
    "rank",
    "video_id",
    "title",
    "channel",
    "url",
}

missing_columns = required_columns - set(combined.columns)

if missing_columns:
    raise ValueError(
        f"Missing required columns: {sorted(missing_columns)}"
    )


print("\nBefore deduplication:")
print(f"Total rows: {len(combined)}")
print(f"Unique video IDs: {combined['video_id'].nunique()}")
print(
    f"Duplicate rows by video_id: "
    f"{combined['video_id'].duplicated().sum()}"
)


# -----------------------------
# Remove duplicate videos
# -----------------------------

unique = (
    combined
    .drop_duplicates(subset="video_id", keep="first")
    .reset_index(drop=True)
)


print("\nAfter deduplication:")
print(f"Unique rows: {len(unique)}")


# -----------------------------
# Keep first 400 unique videos
# -----------------------------

final = unique.head(TARGET_ROWS).copy()

# Replace old rank with final dataset rank
final["rank"] = range(1, len(final) + 1)


print("\nFinal dataset:")
print(f"Rows retained: {len(final)}")


if len(final) < TARGET_ROWS:
    print(
        f"WARNING: Only {len(final)} unique videos are available. "
        f"You need {TARGET_ROWS - len(final)} more unique videos "
        f"to reach {TARGET_ROWS}."
    )
else:
    print("Success: final dataset contains 400 unique videos.")


# -----------------------------
# Save outputs
# -----------------------------

combined_output = OUTPUT_DIR / "youtube_all_batches_combined.csv"
final_output = OUTPUT_DIR / "youtube_recommendations_final_400.csv"

combined.to_csv(combined_output, index=False)
final.to_csv(final_output, index=False)



print("\nSaved files:")
print(f"  Combined raw batches: {combined_output}")
print(f"  Final unique dataset: {final_output}")


# -----------------------------
# Preview
# -----------------------------

print("\nFirst 10 rows of final dataset:")
print(
    final[
        [
            "rank",
            "video_id",
            "title",
            "channel",
            "batch",
            "batch_rank",
        ]
    ].head(10).to_string(index=False)
)