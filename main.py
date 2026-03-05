def get_fibonacci_sequence(n: int):
    """
    Generates the first 'n' terms of the Fibonacci sequence.
    """
    if n <= 0:
        return []
    sequence = [0]
    if n == 1:
        return sequence
    
    sequence.append(1)
    while len(sequence) < n:
        sequence.append(sequence[-1] + sequence[-2])
        
    return sequence

def main():
    try:
        user_input = input("Enter how many Fibonacci terms to generate: ")
        n = int(user_input)
        
        sequence = get_fibonacci_sequence(n)
        
        if sequence:
            print(f"First {n} terms: {', '.join(map(str, sequence))}")
        else:
            print("Please enter a positive integer.")
            
    except ValueError:
        print("Error: Please enter a valid integer.")
    except KeyboardInterrupt:
        print("\nExiting.")

if __name__ == "__main__":
    main()
