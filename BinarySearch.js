/** 
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * var guess = function(num) {}
 */

/**
 * @param {number} n
 * @return {number}
 */
var guessNumber = function(n) {
    let l = 1;
    let r = n;

    while(l<=r){
        let m = l + Math.floor(((r-l)/2))
        let res = guess(m)
        if(res===0){
            return m
        }else if(res === -1){
            r = m-1;
        }else{
            l = m+1;
        }
    }
};


///

/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    /**
     * @param {integer} n Total versions
     * @return {integer} The first bad version
     */
    return function(n) {
        let l = 1;
        let r = n;
        while(l<r){
            let m = l + Math.floor((r-l)/2)
            let isBad = isBadVersion(m)

            if(!isBad){
                l = m+1
            }else{
                r = m
            }
        }
        
        return r
    };
};

///

/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function(nums) {
    let l = 0;
    let r = nums.length - 1;

    while(l<r){
        let m = l + Math.floor((r-l)/2)

        if(nums[m]< nums[m+1]){
            l = m+1;
        }else{
            r = m;
        }
    }

    return r
};


///

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function(arr) {
    
    let l = 0;
    let r = arr.length - 1;

    while(l<=r){
        if(arr[l]<=arr[r]){
            return arr[l]
        }

        let m = l + Math.floor((r-l)/2)

        if(arr[m]<arr[m-1]){
            return arr[m]
        }

        if(arr[l]>arr[m]){
            r = m-1; 
        }else{
            l = m+1
        }
    }
};

//



/**
 * @param {number[]} arr
 * @return {number}
 */
var peakIndexInMountainArray = function(arr) {
    let l = 0;
    let r = arr.length - 1;

    while(l<r){
        let m = l + Math.ceil((r-l)/2)

        if(arr[m-1]>arr[m]){
            r = m-1
        }else{
            l=m
        }
    }

    return l
};


/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */

var nthUglyNumber = function(n, a, b, c) {
    a = BigInt(a);
    b = BigInt(b);
    c = BigInt(c);
    n = BigInt(n);

    function gcd(x, y) {
        while (y !== 0n) {
            [x, y] = [y, x % y];
        }
        return x;
    }

    function lcm(x, y) {
        return (x / gcd(x, y)) * y;
    }

    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);

    const abc = lcm(ab, c);

    function count(x) {
        return (
            x / a +
            x / b +
            x / c -
            x / ab -
            x / ac -
            x / bc +
            x / abc
        );
    }

    let left = 1n;
    let right = 2000000000n;

    while (left < right) {
        const mid = left + (right - left) / 2n;

        if (count(mid) >= n) {
            right = mid;
        } else {
            left = mid + 1n;
        }
    }

    return Number(left);
};

//

/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findClosestElements = function(arr, k, x) {

    let l = 0; 
    let r = arr.length - 1;

    while(l<r){
        let m = l + Math.floor((r-l)/2);
        if((arr[m+k]-x) < (x-arr[m])){
            l = m+1;
        }else{
            r = m
        }
    }    

   return arr.slice(l, l+k)
};


// Binary Search Implementation


class Node{
    constructor(val){
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

   

class BST{
    constructor(){
        this.root = null;
    }


    isEmpty(){
        return this.root === null
    }

    insertNode(val){
        let node = new Node(val)
        if(this.root == null){
            this.root = node;
            return;
        }

        this.#addChild(this.root, node)
    }

    #addChild(root, node){
        if(root.val > node.val){

            if(root.left == null){
                root.left = node;
                
            }else{
                this.#addChild(root.left, node)
            }

        }else{
            
            if(root.right == null){
                root.right = node;
            }else{
                this.#addChild(root.right, node)
            }

        }
    }

    preOrder(){
        function traversal(root){
            if(root == null) return;

            console.log(root.val);
            traversal(root.left);
            traversal(root.right)
        }

        traversal(this.root)
    }

    search(val){
        
        function trav(root, val){
            if(root == null) return false
            if(root.val == val) return true

            if(val < root.val){
               return trav(root.left, val)
            }else{
               return trav(root.right, val)
            }
        }

        return trav(this.root, val)
    }
}

const bst = new BST();

bst.insertNode(3);
bst.insertNode(2);
bst.insertNode(10);
bst.insertNode(30);
let res = bst.search(30)
console.log(res)
