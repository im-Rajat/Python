# Variables and Data Types

Variables, assigning values, global variables, built-in data types, numbers, random numbers and casting.

- Variables:
    ```python
    x= 4 # x is of type int
    x = "Sally" # x is now of type str
    print(x)
    x = str(3) # x will be '3'
    y = int(3) # y will be 3
    z = float(3) # z will be 3.0
    x = 5
    y = "John"
    print(type(x))
    print(type(y))
    ```

- Python Variables - Assign Multiple Values:
    ```python
    x, y, z = "Orange", "Banana", "Cherry"
    print(x)
    print(y)
    print(z)
    ```

- One Value to Multiple Variables:
    ```python
    x = y = z = "Orange"
    print(x)
    print(y)
    print(z)
    ```

- Unpack a Collection:
    ```python
    fruits = ["apple", "banana", "cherry"]
    x, y, z = fruits
    print(x)
    print(y)
    print(z)
    ```

- Output Variables:
    ```python
    x = "awesome"
    print("Python is " + x)
    ```

- Global Variables:
    ```python
    x = "awesome"
    def myfunc():
        print("Python is " + x)
    myfunc()
    ```

- The global Keyword:
    ```python
    def myfunc():
        global x
        x = "fantastic"
    myfunc()
    print("Python is " + x)
    ```

- Built-in Data Types:
    ```python
    Text Type:          str
    Numeric Types:      int, float, complex
    Sequence Types:     list, tuple, range
    Mapping Type:       dict
    Set Types:          set, frozenset
    Boolean Type:       bool
    Binary Types:       bytes, bytearray, memoryview

    x = 5
    print(type(x))
    ```

- Setting the Data Type:
    ```python
    x = "Hello World"                               str
    x = 20                                          int
    x = 20.5                                        float
    x = 1j                                          complex
    x = ["apple", "banana", "cherry"]               list
    x = ("apple", "banana", "cherry")               tuple
    x = range(6)                                    range
    x = {"name" : "John", "age" : 36}               dict
    x = {"apple", "banana", "cherry"}               set
    x = frozenset({"apple", "banana", "cherry"})    frozenset
    x = True                                        bool
    x = b"Hello"                                    bytes
    x = bytearray(5)                                bytearray
    x = memoryview(bytes(5))                        memoryview
    ```

- Setting the Specific Data Type:
    ```python
    x = str("Hello World")                          str
    x = int(20)                                     int
    x = float(20.5)                                 float
    x = complex(1j)                                 complex
    x = list(("apple", "banana", "cherry"))         list
    x = tuple(("apple", "banana", "cherry"))        tuple
    x = range(6)                                    range
    x = dict(name="John", age=36)                   dict
    x = set(("apple", "banana", "cherry"))          set
    x = frozenset(("apple", "banana", "cherry"))    frozenset
    x = bool(5)                                     bool
    x = bytes(5)                                    bytes
    x = bytearray(5)                                bytearray
    x = memoryview(bytes(5))                        memoryview
    ```

- Python Numbers:
    ```python
    # There are three numeric types in Python:
    x = 1 # int
    y = 2.8 # float
    z = 1j # complex
    #convert from int to float:
    a = float(x)
    #convert from float to int:
    b = int(y)
    #convert from int to complex:
    c = complex(x)
    ```

- Random Number:
    ```python
    import random
    print(random.randrange(1, 10))
    ```

- Python Casting:
    ```python
    x = int(1) # x will be 1
    y = int(2.8) # y will be 2
    z = int("3") # z will be 3
    x = float(1) # x will be 1.0
    y = float(2.8) # y will be 2.8
    z = float("3") # z will be 3.0
    w = float("4.2") # w will be 4.2
    x = str("s1") # x will be 's1'
    y = str(2) # y will be '2'
    z = str(3.0) # z will be '3.0'
    ```

## Sources

- [W3Schools Python Tutorial](https://www.w3schools.com/python/default.asp)
