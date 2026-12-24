# Lists and Collections

Lists, the list() constructor, looping lists and the four collection types.

- Python Lists:
    - Lists are used to store multiple items in a single variable.
    - Lists are one of 4 built-in data types in Python used to store collections of data, the other 3 are
        - Tuple,
        - Set, and
        - Dictionary, all with different qualities and usage.
    ```python
    thislist = ["apple", "banana", "cherry"]
    print(thislist)
    print(len(thislist))
    list1 = ["abc", 34, True, 40, "male"]
    ```

- The list() Constructor:
    ```python
    thislist = list(("apple", "banana", "cherry")) # note the double round-brackets
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    thislist.insert(2, "watermelon")
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    thislist.append("orange") # at the end
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    tropical = ["mango", "pineapple", "papaya"]
    thislist.extend(tropical)
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    thislist.remove("banana")
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    thislist.pop(1)
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    thislist.pop() # Remove the last item:
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    del thislist[0] # Remove the first item:
    print(thislist)

    thislist = ["apple", "banana", "cherry"]
    del thislist # Delete the entire list:

    thislist = ["apple", "banana", "cherry"]
    thislist.clear() # The clear() method empties the list.
    print(thislist)
    ```

- Loop Lists:
    ```python
    thislist = ["apple", "banana", "cherry"]
    for x in thislist:
        print(x)
    for i in range(len(thislist)):
        print(thislist[i])
    
    i = 0
    while i < len(thislist):
        print(thislist[i])
        i = i + 1
    thislist = ["apple", "banana", "cherry"]
    [print(x) for x in thislist]
    ```

- Python Collections (Arrays) : There are four collection data types in the Python programming language:
    - List is a collection which is ordered and changeable. Allows duplicate members.
    - Tuple is a collection which is ordered and unchangeable. Allows duplicate members.
    - Set is a collection which is unordered, unchangeable (you can't change an item, but you can add or remove items), and unindexed. No duplicate members.
    - Dictionary is a collection which is ordered (since Python 3.7) and changeable. No duplicate keys.

## Sources

- [W3Schools Python Tutorial](https://www.w3schools.com/python/default.asp)
