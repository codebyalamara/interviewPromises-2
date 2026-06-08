const cl = console.log

const spinner = document.getElementById('spinner')
const startInterviewBtn = document.getElementById('startInterviewBtn')

function hrCall () {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() > 0.2 ? true : false

            if (success) {
                let res = `Candidate is shortlisted for 1st Interview.`
                resolve(res)

            } else {
                let err = `Looking for a candidate.`
                reject(err)
            }

        }, 900)
    })
}

function firstRound () {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() > 0.4 ? true : false

            if (success) {
                let res = `Candidate is shortlisted for 2nd round.`
                resolve(res)

            } else {
                let err = `Candidate is not good in basics.`
                reject(err)
            }

        }, 600)
    })
}

function secondRound () {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() > 0.4 ? true : false

            if (success) {
                let res = `Candidate is shortlisted for final round.`
                resolve(res)

            } else {
                let err = `Candidate is not able to explain code.`
                reject(err)
            }

        }, 500)
    })
}

function finalRound () {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() > 0.5 ? true : false

            if (success) {
                let res = `Candidate is selected for given Profile !!!`
                resolve(res)

            } else {
                let err = `Candidate is not able to explain his/her project`
                reject(err)
            }

        }, 400)
    })
}

function startInterviewProcess () {

    spinner.classList.remove('d-none')

    hrCall()
        .then(res => {
            cl(res)
            return firstRound()
        })
        .then(res => {
            cl(res)
            return secondRound()
        })
        .then(res => {
            cl(res)
            return finalRound()
        })
        .then(res => {
            cl(res)
            Swal.fire({
                title: res,
                icon: 'success',
                timer: 3000
            })
        })
        .catch(err => {
            cl(err)
            Swal.fire({
                title: err,
                icon: 'error',
                timer: 3000
            })
        })
        .finally(() => {
            spinner.classList.add('d-none')
        })
}

startInterviewBtn.addEventListener('click', startInterviewProcess)