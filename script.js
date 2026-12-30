//your JS code here. If required.
function secondHighest(arr) {
    let highest = -Infinity;
    let second = -Infinity;

    for (const value of arr) {
        const num = Number(value);

        if (num > highest) {
            second = highest;
            highest = num;
        } else if (num < highest && num > second) {
            second = num;
        }
    }

    return second;
}