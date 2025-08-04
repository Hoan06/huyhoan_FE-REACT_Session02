const sum = (arr) => {
    let total=0;
    for (const item of arr){
        if (item % 2==0){
            total+=item;
        }
    }
    console.log(total);
}

sum([1, 2, 3, 4, 5, 6]);
