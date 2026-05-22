def calculate_grade(percentage):
    if percentage >= 90:
        return "A"
    elif percentage >= 70:
        return "B"
    else:
        return "C"

def transform_data(df):
    # Remove columns that are completely empty/null
    df = df.dropna(axis=1, how='all')
    
    df["total"] = (
        df["maths"] +
        df["science"] +
        df["english"]
    )
    df["percentage"] = df["total"] / 3
    df["grade"] = df["percentage"].apply(calculate_grade)
    
    final_df = df[[
        "id",
        "student_name",
        "total",
        "percentage",
        "grade"
    ]]
    
    final_df.columns = [
        "student_id",
        "student_name",
        "total",
        "percentage",
        "grade"
    ]
    
    print("Transformation Completed")
    return final_df
