fetch('data.json')
    .then(response =>
        response.json()
    )
    .then(data => {
        console.log(data)
        afficherRecette(data)
    }
    );



// role : recupere les recettes un par un et de les afficher dans le dom 
// parametre :du tableau des recettes
// return : rien car elle affiche

function afficherRecette(tableauRecettes) {

    tableauRecettes.forEach(recette => {
        let etapesListe = ""
        let ingredientsListe = ""

        // boucle for each pour aller cherche les ingredient un par un dans le tableau 
        recette.etapes.forEach(etape => {
            etapesListe += `<li>${etape.descEtape}</li>`
        });

        recette.ingredients.forEach(ingredient => {
            ingredientsListe += `<li>${ingredient.quantite}${ingredient.unite} ${ingredient.aliment}</li>`
        });

        let recetteCard =
            `
<div class="mgb80 bg-white clr-dark radius pad-30">

    <h2 class="clr-orange bold titre-recette mgb20 ">
        ${recette.nom}
        <a href="" class="txt-none clr-orange ml35">
        <i class="ph-fill ph-heart"></i></a>
        <a href="" class="txt-none clr-orange">
        <i class="ph-fill ph-share-fat"></i></a>
    </h2>

    <div class=" flex gap30">

        <!-- IMAGE -->
        <div class="w30 flex gap5"> 
                <img src="${recette.img}" alt="" class="w100 border-radius15 main-img">
                <img src="${recette.img}" alt="" class="sec-img border-radius15 w100 ">
                <img src="${recette.img}" alt="" class="sec-img border-radius15 w100 ">
                <img src="${recette.img}" alt="" class="sec-img border-radius15 w100 ">
        </div>

        <!-- DETAILS -->
        <div class="w30 flex column gap30 clr-orange">

            <div class="flex gap5 ">

            <i class="ph-fill flex align-center ph-fork-knife"></i>
                <p class="clr-orange line">
                    ${recette.portions}
                </p>
                

            <i class="ph-fill flex align-center ph-fire"></i>
                <p class="clr-orange line">
                    ${recette.tempCuisson}
                </p>
            

            <i class="ph-fill flex align-center ph-alarm "></i>
                <p class="clr-orange line">
                    ${recette.tempPreparation}
                </p>
            
            </div>

            <div>
                <h3 class="clr-orange bold mgb15">Détails</h3>

                <p class="clr-orange line">
                    ${recette.desc}
                </p>
            </div>

            <div>
                <h3 class="clr-orange bold mgb15">Ingrédients</h3>

                <ul class="clr-grey" >
                    ${ingredientsListe}
                </ul>
            </div>

        </div>

        <!-- ETAPES -->
        <div class="w30">

            <h3 class="clr-orange bold mgb15">
                Étapes
            </h3>

            <ol class="clr-grey flex gap8">
                ${etapesListe}
            </ol>

        </div>

    </div>

</div>`

        document.querySelector("#user-container").innerHTML += recetteCard;

    });
}