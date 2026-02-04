from transformers import pipeline

generator = pipeline("text-generation", model="gpt2")


def generate_story(genre, character, plot_twist):
    prompt = f"Write a {genre} story with a character named {character} and a plot twist: {plot_twist}"
    story = generator(prompt, max_length=1000, num_return_sequences=1)[0][
        "generated_text"
    ]
    return story
