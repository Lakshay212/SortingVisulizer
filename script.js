const number=document.querySelector(".number")
const speed=document.querySelector(".speed")
const shuffle=document.querySelector(".Shuffle")
const sort=document.querySelector(".Sort")
const m=100
function lowestI(result){
    let lowest=10000
    for(let i=0;i<result.length;i++){
        let a=arr.indexOf(result[i])
        if(a<lowest && a>=0){
            lowest=a
        }
    }
    return lowest
}
function createBars(i,arr){
    const value=arr[i]*(500/num)
    const bars=document.querySelectorAll(".bar")
    if(i!=0){
        bars[i-1].classList.remove("red")
    }
    bars[i].style.height=`${value}px`;
}
function arrayCreate(n) {
    return Array.from({ length: n }, (_, i) => i + 1);
}
function Shuffle(arr){
    for(let i=arr.length-1;i>0;i--){
        let index=Math.floor(Math.random()*(arr.length))
        let temp=arr[i]
        arr[i]=arr[index]
        arr[index]=temp
        barsHTML(arr.length,arr)
    }
    return arr
}
function sleep(m){
    return new Promise(resolve=> setTimeout(resolve,m))
}
function swap(i1,i2){
    return new Promise((resolve,reject)=>{

        const bars=document.querySelector(".bars")
        const bar=bars.children
        let bar1=bar[i1]
        let bar2=bar[i2]
        const nextbar=(i1<i2)?bar2.nextSibling:bar1.nextSibling
        bars.insertBefore(bar2,bar1)
        bars.insertBefore(bar1,nextbar)
        resolve()
    })

}
//These sorts are taken from Chatgpt because of time
async function BubbleSort(n,arr){
    // let m=1000
    for(var i=0;i<n-1;i++){
        for(var j=0;j<n-i-1;j++){
            if(halt!=0){
                return arrayCreate(num);
            }
            const bars=document.querySelectorAll(".bar")
            bars[j].classList.add("red")
            if(arr[j]>arr[j+1]){
                let temp=arr[j+1]
                arr[j+1]=arr[j]
                arr[j]=temp
                swap(j,j+1)
            }
            await sleep(m/spe)
            barsHTML(arr.length,arr)
            if(!sorting){
                barsHTML(num,arr)
                return arr;
            }
        }
    }
    
    return arr
}
async function insertionSort(arr) {
    // let m=1000
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            if(halt!=1){
                return arrayCreate(num);
            }
            await sleep(m/spe)
            const bars=document.querySelectorAll(".bar")
            swap(j,j+1)
            bars[j+1].classList.add("red")
            arr[j + 1] = arr[j];
            j--;
                        
        }
        arr[j + 1] = key;
        
        barsHTML(arr.length,arr)
    }
    
    return arr;
}
async function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    if(halt!=3){
        return arrayCreate(num);
    }
    const mid = Math.floor(arr.length / 2);
    const left = await  mergeSort(arr.slice(0, mid));
    const right =await mergeSort(arr.slice(mid));
    // console.log(left,right)
    return await merge(left, right);
}

async function merge(left, right) {
    let result = [], i = 0, j = 0;
    while (i < left.length && j < right.length) {
        result.push(left[i] < right[j] ? left[i++] : right[j++]);
    }
    if(halt!=3){
        return arrayCreate(num);
    }
    const index=lowestI(result)
    let c=0
    for(let i=index;i<result.length+index;i++){
        arr[i]=result[i-index]
        barsHTML(arr.length,arr)
        const bars=document.querySelectorAll(".bar")
        bars[i].classList.add("red")
        await sleep(m/spe)
        
        
    }
    // barsHTML(arr.length,arr)
    console.log(arr)
    return result.concat(left.slice(i)).concat(right.slice(j));
}
async function SelectionSort(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        const bars=document.querySelectorAll(".bar")
        bars[i].classList.add("red")
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
            if(halt!=2){
                return arrayCreate(num);
            }
            
        }
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            bars[minIdx].classList.add("green")
        }
        await sleep(m/spe)
        barsHTML(arr.length,arr)
        
    }
    barsHTML(arr.length,arr)
    return arr;
}
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pivotIndex = await partition(arr, low, high);
        if(halt!=4){
            return 0;
        }
        await quickSort(arr, low, pivotIndex - 1);
        await quickSort(arr, pivotIndex + 1, high);
    }
}

async function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            // await sleep(50); // Delay for visualization
        }
    }
    // console.log(arr)
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    // await sleep(50);
    console.log(arr)
    for(let i=low;i<=high;i++){
        if(halt!=4){
            return 0;
        }
        createBars(i,arr)
        const bars=document.querySelectorAll(".bar")
        bars[i].classList.add("red")
        await sleep(m/spe)
    }
    return i + 1;
}
function getDigit(num, i) {
    return Math.floor(Math.abs(num) / Math.pow(10, i)) % 10;
}

function digitCount(num) {
    return num === 0 ? 1 : Math.floor(Math.log10(Math.abs(num))) + 1;
}

function mostDigits(nums) {
    let maxDigits = 0;
    for (let num of nums) {
        maxDigits = Math.max(maxDigits, digitCount(num));
    }
    return maxDigits;
}

async function radixSort(arr) {
    const maxDigitCount = mostDigits(arr);
    for (let k = 0; k < maxDigitCount; k++) {
        let buckets = Array.from({ length: 10 }, () => []);
        for (let num of arr) {
            let digit = getDigit(num, k);
            buckets[digit].push(num);
            
        }
        
        arr = [].concat(...buckets);
        let narr=arr
        for(let i=0;i<arr.length;i++){
            if(halt!=5){
                return arrayCreate(num);
            }
            createBars(i,narr)
            const bars=document.querySelectorAll(".bar")
            bars[i].classList.add("red")
            await sleep(m/spe)
            
            console.log(arr)
        }
        barsHTML(arr.length,arr)
    }
    
        
    return arr;
}

function barsHTML(n,arr){
    const bar=document.querySelector(".bars")
    bar.innerHTML=""
    for(let i=0;i<n;i++){
        const nbar=document.createElement("div")
        nbar.setAttribute("style",`height:${(arr[i])*(500/n)}px; width:${1300/n}px;`)
        nbar.classList.add("bar")
        bar.appendChild(nbar)
    }
}
let num=100
let spe=1
let arr=arrayCreate(num)
let sortM="Bubblesort"
document.querySelector(".Bubblesort").classList.add("glow")
let sorting=true
let halt=0
barsHTML(num,arr)
document.querySelector(".list").addEventListener("click",(e)=>{
    if(e.target.classList.contains("sort")){
        document.querySelector(`.${sortM}`).classList.remove("glow")
        sortM=e.target.dataset.sort
        
        if(sortM==="Bubblesort"){
            halt=0
        }
        else if(sortM==="Insertionsort"){
            halt=1
        }
        else if(sortM==="Selectionsort"){
            halt=2
        }
        else if(sortM==="Mergesort"){
            halt=3
        }
        else if(sortM==="Quicksort"){
            halt=4
        }
        else if(sortM==="Radixsort"){
            halt=5
        }
        
        const a=e.target.classList.add("glow")
    }
})
number.addEventListener("input",()=>{
    const value=number.value
    const Num=document.querySelector(".Num")
    Num.innerHTML=value
    num=value
    arr=arrayCreate(num)
    sorting=false
    barsHTML(num,arr)
})

speed.addEventListener("input",()=>{
    let value=speed.value
    const Spe=document.querySelector(".Spe")
    if(value>=1){
        value=Math.floor(value)
    }
    Spe.innerHTML=value
    spe=value
})
shuffle.addEventListener("click",()=>{
    arr=Shuffle(arr)
    console.log(arr)
    sorting=false
})
sort.addEventListener("click",async ()=>{
    sorting=true
    if(sortM==="Bubblesort"){
        halt=0
        arr=await BubbleSort(num,arr)
        barsHTML(arr.length,arr)
    }
    else if(sortM==="Insertionsort"){
        halt=1
        arr=await insertionSort(arr)
        barsHTML(arr.length,arr)
    }
    else if(sortM==="Selectionsort"){
        halt=2
        arr=await SelectionSort(arr)
        barsHTML(arr.length,arr)
    }
    else if(sortM==="Mergesort"){
        halt=3
        arr=await mergeSort(arr)
        barsHTML(arr.length,arr)
    }
    else if(sortM==="Quicksort"){
        halt=4
        await quickSort(arr)
        if(halt!=4){
            arr=arrayCreate(num);
        }
        barsHTML(arr.length,arr)
    }
    else if(sortM==="Radixsort"){
        halt=5
        arr=await radixSort(arr)
        barsHTML(arr.length,arr)
    }
    // console.log(arr) 
})
console.log("Work in progress")
