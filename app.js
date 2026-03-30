// 1> Find the missing number in a given 1..n array
function findmissing(arr , n){
    let total = (n *(n + 1)/2)
    let sum = 0

    for (let i = 0; i <arr.length; i++){
        
        sum += arr[i]
    }
    return total - sum 
}

console.log(findmissing([1,2,4,5] , 5))

// 2> Remove duplicates from a sorted array

function removeduplicates(arr){

    let i = 0 
    for(let j = 1; j < arr.length; j++){
        if (arr[j] != arr[i]){
            i++
            arr[i] = arr[j]
        }
    }
    return arr.slice(0 , i+1)
}

console.log(removeduplicates([1, 1, 2, 2, 3, 4, 4, 5]));


// 3> Find first non-repeating character.

function firstnonrepchar(str){
    obj={}
    for(let i=0; i<str.length; i++){
        if(obj[str[i]]){
            obj[str[i]]++
        }else{
            obj[str[i]]=1
        }
    }

    for(let i=0; i<str.length; i++){
        if(obj[str[i]] === 1){
            return str[i]
        }
    }
    
}

console.log(firstnonrepchar("aabbccdefg"))


// 4> Find the pair with given sum in an array

function findPair(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [arr[i], arr[j]];
            }
        }
    }
    return null;
}


// second metho



function findPair(arr, target) {
    let obj = {};

    for (let i = 0; i < arr.length; i++) {
        let current = arr[i];
        let needed = target - current;

        if (obj[needed]) {
            return [needed, current];
        }

        obj[current] = true;
    }

    return null;
}




// 5> Check if two strings are anagrams.

function isAnagram(str1, str2) {
    if (str1.length !== str2.length) return false;

    let obj = {};

    for (let char of str1) {
        obj[char] = (obj[char] || 0) + 1;
    }

   
    for (let char of str2) {
        if (!obj[char]) {
            return false;
        }
        obj[char]--;
    }

    return true;
}