//////////////////////////home work////////////////////////


// 1-masala
// function palinomSubString(str) {
//     let longest = "";
//     for (let i = 0; i < str.length; i++) {
//         for (let j = i; j < str.length; j++) {
//             let sub = str.substring(i, j + 1);
//             let rev = sub.split("").reverse().join("");
//             if (sub === rev && sub.length > longest.length) {
//                 longest = sub;
//             }
//         }
//     }
//     return longest;
// }
// console.log(palinomSubString("babad"));

// 2-masala
// function rorateArray(arr,num){
// let kesish=arr.splice(0,num)
// return arr.concat(kesish)
// }
// console.log(rorateArray([1,2,3,4,5],3));

// 3-masala
// function twoSum(arr, num) {
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i + 1; j < arr.length; j++) {
//             if (arr[i] + arr[j] === num) {
//                 return [i,j]
//             }
//         }
//     }
// }
// console.log(twoSum([2,7,11,15], 9));

// 4-masala
// function arrSum(arr, num) {
//     let result = 0
//     for (const element of arr) {
//         result += element 
//     }
//     if (result === num) {
//         return true
//     } else {
//         return false
//     }
//     return result
// }
// console.log(arrSum([2, 4, 1], 7));

// 5-masala
// function twoArr(arr1,arr2){
// let result=[]
// for (let i = 0; i < arr1.length; i++) {
//     if(arr1[i]!==arr2[i]){
//      result.push(arr1[i],arr2[i])
//     }
// }
// return result
// }
// console.log(twoArr([2,4,1],[2,3,8]));

// 6-masala
// function mostFrequentElement(arr) {
//     let obj = {};
//     let max = 0;
//     let result = arr[0];
//     for (let i = 0; i < arr.length; i++) {
//         let val = arr[i];
//         obj[val] = (obj[val] || 0) + 1;
//         if (obj[val] > max) {
//             max = obj[val];
//             result = val;
//         }
//     }
//     return result;
// }
// console.log(mostFrequentElement([1, 3, 1, 3, 2, 1]));

// 7-masala
// function incrimentDigits(str){
// let result=""
// for (let i = 0; i < str.length; i++) {
//      let Str=str[i]
//      if(!isNaN(Str) && Str!==" "){
//       result+=Number(Str)+1
//      }else{
//         result+=Str
//      }
// }
// return result
// }
// console.log(incrimentDigits("abc123"));

// 8-masala
// function longestIncreasingSubarray(arr) {
//   let a = 1 
//   let b = 1
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[i - 1]) {
//       b++
//       a = Math.max(a, b)
//     } else {
//       b = 1
//     }
//   }
//   return a
// }
// console.log(longestIncreasingSubarray([10, 20, 30, 10, 40, 50, 52, 55, 6]));

// 9-masala
// function count0ccurrences(arr){
// let obj={}
// for (let i = 0; i < arr.length; i++) {
//     if(obj[arr[i]]){
//         obj[arr[i]]++
//     }else{
//         obj[arr[i]]=1
//     }
// }
// return obj
// }
// console.log(count0ccurrences([1,2,2,3,4,4,4,5]));

// 10-masala
// function matrixSum(arr){
// let result=0
// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length; j++) {
//         result+=arr[i][j]
//     }
// }
// return result
// }
// console.log(matrixSum([[1,2,3],[4,5,6],[7,8,9]]));



