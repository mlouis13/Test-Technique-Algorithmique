function afficherToutLesElementsSaufPremier(tab) {
	let deuxiemetab = [];
	for (i = 1; i < tab.length; i++) {
		deuxiemetab.push(tab[i]);
	}
	return deuxiemetab;
}
console.log(afficherToutLesElementsSaufPremier(["lol", "neuille", 67]));
