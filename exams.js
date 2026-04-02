class Exams{
    constructor(weight, correct){
        this.Weights = weight
        this.correctQuestions = correct
        this.studentExams = []
    };

    addExam(answers){
        let examScore = 0;
    
        let questions = Object.keys(answers.values)
    
        for (let i=0 ; i < questions.length; i++ ){
            let q = questions[i]
            if (answers.values[q] === this.correctQuestions[q]){
                examScore+=this.Weights[q];
            }
            else{
                examScore+=0;
            };
        }
        this.studentExams.push(examScore)
    };

    average(){
        const sumGrade = this.studentExams.reduce((sum, grade)=> sum+grade, 0);

        const avg = sumGrade/(this.studentExams).length

        return `Avarage: ${avg}`
    };

    minGrade(n){
        let ordenated = this.studentExams;
        ordenated.sort((a,b)=>a-b);
        const minors = [];
        for (let i=0; i<n; i++){
            if (ordenated[i]<=10){
                minors.push(ordenated[i])
            }
        }
        return `Minors grades: ${minors}`
    };
    
    maxGrades(n){
        let ordenated = this.studentExams;
        ordenated.sort((a,b)=>b-a);
        const greaters = [];
        for (let i=0; i<n; i++){
            if (ordenated[i]>0){
                greaters.push(ordenated[i])
            }
        }
        return `Greater grades: ${greaters}`
    };
    
    greaterThan(n){
        const greater = this.studentExams.filter(grade => grade>n);
        return `Grades greater than ${n}: ${greater}`
    };

    smallerThan(n){
        const smaller = this.studentExams.filter(grade => grade<n);
        return `Grades smaller than ${n}: ${smaller}`
    };
}

const calculo1 = new Exams({q1: 2, q2: 2, q3: 2, q4: 2, q5: 2}, {q1: 'a',q2: 'b',q3: 'c',q4: 'd',q5: 'e'})

calculo1.addExam({
  student: 'Pedro',
  values: { q1: 'a', q2: 'b', q3: 'c', q4: 'd', q5: 'e' },
});

calculo1.addExam({
  student: 'Plinio',
  values: { q1: 'a', q2: 'x', q3: 'c', q4: 'y', q5: 'e' },
});


console.log(calculo1.smallerThan(7))
console.log(calculo1.greaterThan(7))
console.log(calculo1.minGrade(3))
console.log(calculo1.maxGrades(3))
console.log(calculo1.average())
