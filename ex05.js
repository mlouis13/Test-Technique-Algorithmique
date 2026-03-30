function afficherUniquementPair(tabNum) {
	let tabpair = [];
	for (i = 0; i < tabNum.length; i++) {
		if (tabNum[i] % 2 === 0) {
			tabpair.push(tabNum[i]);
		}
	}
	return tabpair;
}
console.log(afficherUniquementPair([1, 2, 3, 4, 5, 6]));
