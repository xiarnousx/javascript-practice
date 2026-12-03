# Chapter One The Example

## Tips and Notes

- When you have to add a feature to a program but the code is not structured in a convenient way, first refactor the program to make it easy to add the feature, then add the feature.
- Before you start refactoring, make sure you have a solid suite of tests. These tests must be self-checking
- Refactoring changes the programs in small steps, so if you make a mistake, it is easy to find where the bug is.
- When programming, follow the camping rule: Always leave the code base healthier than when you found it.
- The true test of good code is how easy it is to change it.

## Refactoring 101

- Split Loop e.g) to isolate accumulation
- Slide Statement e.g) to bring initialization code next to accumulation
- Extract Function e.g) to create functions for calculating totals
- Inline Variable e.g) to remove the variable completely 
- Replace Loop with Pipeline e.g) reduce 
- Replace Conditional with Polymorphism
- Replace Type Code with Subclasses

# Chapter Two Principles in Refactoring

## Tips and Notes

- If someone says their code was broken for a couple of days while they are refactoring, you can be pretty sure they were not refactoring.
- The whole purpose of refactoring is to make us program faster, producing more value with less effort.