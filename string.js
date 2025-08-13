const inputstring =document.querySelector("#inputpara")
const result1 =document.querySelector("#result")


function countpara(){
    inputSTR =inputstring.value
    console.log(inputSTR.length)
    result1.textContent = inputSTR.length

}


function countvowel(){
    inputvowel=inputstring.value
    const vowele= 'aeiouAEIOU'
    let count=0

    for(let i=0; i<inputvowel.length;i++){
        if(vowele.includes(inputvowel[i])){
           
         count++
        }
    }
    result1.textContent = count
    //inputstring.value=''

}

function fristword(){
    inputfrist =inputstring.value

     result1.textContent= inputfrist.charAt(0)


 
}

function spitstring (){
    inputsplitstr = inputstring.value
    console.log(inputsplitstr.split('  '))
     result1.textContent= inputsplitstr.split('  ')

      
} 
function firstUpper() {
    inputfirst =inputstring.value
    uppercase=true

    for(i=0; i<inputfirst.length;i++){
        if(inputfirst[i]===''){
            out  += ' '
            uppercase=true

        }else if(uppercase){
            out +=inputfirst[i].toUpperCase()
            uppercase=false

        }else{
            out +=inputfirst[i]
        }
        result1.textContent=out
        
    }
   

}



function palindrome(){
    palivalue =inputstring.value

    // const out =palivalue.toLowerCase().split('')
    // result= out.reverse().join('')
    // result1.textContent = result

     let reversed=''
     for(let i=palivalue.length-1;i>=0;i--){
        reversed=palivalue[i]+reversed

     }
     return palivalue == reversed
 
   

}
console.log(palindrome())


function addhypan(){
    hyphen =inputstring.value
    for(i=0;i<hyphen.length;i++){
        if(hyphen[i]===' '){
            add=add + '-'
            result1.textContent=add

        }else{
            hyphen[i]
        }
    }

}


function startend(){
    strtend =inputstring.value
   if(strtend[0]===strtend[strtend.length-1]){
     result1.textContent="Start and End same letter"
   }else{
     result1.textContent="Is not Same"
   }
   
}

