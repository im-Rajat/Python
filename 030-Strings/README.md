# Strings

Strings: indexing, length, checking, slicing, modifying, concatenation, formatting and escape characters.

- Strings:
    ```python
    a = "Hello"
    print(a)
    a = """Lorem ipsum dolor sit amet,
    consectetur adipiscing elit,
    sed do eiusmod tempor incididunt
    ut labore et dolore magna aliqua."""
    print(a)
    ```

- Strings are Arrays:
    ```python
    a = "Hello, World!"
    print(a[1])
    for x in "banana":
        print(x)
    ```

- String Length:
    ```python
    a = "Hello, World!"
    print(len(a))
    ```

- Check String:
    ```python
    txt = "The best things in life are free!"
    print("free" in txt) # returns True
    ```

- Check if NOT:
    ```python
    txt = "The best things in life are free!"
    print("expensive" not in txt)
    ```

- Slicing Strings:
    ```python
    b = "Hello, World!"
    print(b[2:5]) # Get the characters from position 2 to position 5 (not included):
    print(b[:5]) # Get the characters from the start to position 5 (not included):
    print(b[2:]) # Get the characters from position 2, and all the way to the end:
    print(b[-5:-2]) # Use negative indexes to start the slice from the end of the string:
    ```

- Modify Strings:
    ```python
    a = "Hello, World!"
    print(a.upper())
    print(a.lower())
    # The strip() method removes any whitespace from the beginning or the end:
    print(a.strip()) # returns "Hello, World!"
    # The replace() method replaces a string with another string:
    print(a.replace("H", "J"))
    # The split() method splits the string into substrings if it finds instances of the separator:
    print(a.split(",")) # returns ['Hello', ' World!']
    ```

- String Concatenation:
    ```python
    a = "Hello"
    b = "World"
    c = a + " " + b
    print(c)
    ```

- String Format:
    ```python
    quantity = 3
    itemno = 567
    price = 49.95
    myorder = "I want {} pieces of item {} for {} dollars."
    print(myorder.format(quantity, itemno, price))
    myorder = "I want to pay {2} dollars for {0} pieces of item {1}."
    print(myorder.format(quantity, itemno, price))
    ```

- Escape Characters:
    - The escape character allows you to use double quotes when you normally would not be allowed.
    - `txt = "We are the so-called \"Vikings\" from the north."`

- More about String methods: https://www.w3schools.com/python/python_ref_string.asp

## Sources

- [W3Schools Python Tutorial](https://www.w3schools.com/python/default.asp)
