const exemplePersonne = [
	{
		prenom: "Toto",
		nom: "Tutu",
		age: 26,
	},
	{
		prenom: "hehe",
		nom: "Tutu",
		age: 67,
	},
	{
		prenom: "soan",
		nom: "Tutu",
		age: 2,
	},
];

function chercherPersonneParPrenom(tabPersonne, nom) {
	for (let j = 0; j < tabPersonne.length; j++) {
		if (nom == tabPersonne[j].prenom) {
			return tabPersonne[j].age;
		}
	}
}
console.log(chercherPersonneParPrenom(exemplePersonne, "soan"));
