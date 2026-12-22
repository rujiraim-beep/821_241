/* 
&& และ
|| หรือ
! not ไม่
*/

let number1 = 5
let number2 = 8
//true || false = true
let condition = number1 >= 3 || number2 >= 10
console.log('result of condition:', condition) 


/* 
loop
while
for
*/
let counter = 0
while(counter <= 10){
    console.log('Hi')
    counter = counter + 1
}

for (let counter = 0; counter < 10; counter++){
    console.log('xxx')
}


/*
array
*/

let age1 = 30
let age2 = 40

let ages = [10, 20, 30]
console.log('ages:', ages[0])
console.log('ages:', ages[1]) 

ages = [100]
console.log('ages:', ages[0])

ages.push(40)
console.log(ages)

ages.pop()
console.log(ages)

let name_list = ['aaa', 'bbb', 'ccc']
name_list.push('ddd')
console.log(name_list)

for (let index = 0; index < name_list.length; index++){
    console.log('name_list',name_list[index])
}


/*
object
*/
let student = [{
    age: 30,
    name: 'aa',
    grade: 'F'
},{
    age: 50,
    name: 'bb',
    grade: 'A'
}]
for (let index = 0; index < student.length; index++){
    console.log(student[index].age)
    console.log(student[index].name)
    console.log(student[index].grade)
}

//

let score1 = 50 
let grade = ''

function calculation_grade(score){
    if (score >= 80){
    grade = 'A'
    }else if (score >= 70){
    grade = 'B'
    }else if (score >= 60){
    grade = 'C'
    }else if (score >= 50){
    grade = 'D'
    }else{
    grade = 'F'
    }
    return grade

}

//เรียกใช้ฟังก์ชัน
let grade1 = calculation_grade(90)
console.log(grade1)

let score = [10,20,30]
for (let index = 0; index < score.length; index++){
    console.log('score',score[index])
}


score= score.map((s) => {
    return s + 10
})
score.forEach((s) => {
    console.log('score',s)
})

