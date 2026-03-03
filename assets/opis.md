Opis zadatka
Potrebno je izraditi web sekciju koja sadrži:
 
1. Layout sekcije

        • Naslov sekcije i opis.
        • Dvokolumni layout:

    o Lijeva strana: slika
    o Desna strana: accordion komponenta
        • Layout mora biti responzivan (raditi na desktopu i mobilnim uređajima).

2. Accordion komponenta

    • Accordion sadrži 4 stavke, od kojih je:
        o prva stavka otvorena po defaultu
        o ostale stavke zatvorene
    • Klikom na stavku:
        o otvara se njen sadržaj
        o ostale stavke se zatvaraju (u jednom trenutku otvorena je samo jedna stavka)
    • Accordion mora biti generički implementiran, tako da se može koristiti za bilo koji broj stavki.

3. Tehnički zahtjevi
    • Semantički HTML5
    • CSS: vlastiti CSS, responzivan layout, bez CSS frameworka (Bootstrap, Tailwind, itd.)
    • JavaScript: vanilla JS ili jQuery, implementacija logike accordiona, bez frontend frameworka (React,
    Vue, Angular)
    • Kod treba biti čitljiv, modularan i spreman za integraciju u projekt.



  <!-- item 2 -->


                    <!-- item 3 -->
               

                    <!-- item 4 -->
                    




                <li class="accordion-item">
                    <button class="accordion-item__trigger" type="button" aria-expanded="false" aria-controls="accordion-panel-2" id="accordion-btn-2">
            <span class="accordion-item__icon accordion-item__icon--default accordion-item__icon--medium" aria-hidden="true">
                <img src="assets/svg/srednje-tvrtke.svg" width="20" height="20" alt="" />
            </span>
                        <span class="accordion-item__label">Za srednje/velike tvrtke</span>
                        <span class="accordion-item__chevron accordion-item__chevron--down" aria-hidden="true"></span>
                    </button>
                    <div class="accordion-item__content" id="accordion-panel-2" role="region" aria-labelledby="accordion-btn-2" hidden>
                        <p class="accordion-item__description">
                            Kompaktna rješenja prilagođena manjim prostorima s fleksibilnim
                            paketima. Omogućujemo vam da bez dodatnih troškova poboljšate
                            zadovoljstvo zaposlenika uz minimalno održavanje i maksimalnu
                            dostupnost.
                        </p> 
                        <p class="accordion-item__stat">
                <span class="accordion-item__stat-icon" aria-hidden="true">
                    <img src="assets/svg/active-users.svg" width="20" height="20" alt="" />
                </span>
                            <span class="accordion-item__stat-text">150+ aktivnih korisnika</span>
                        </p>
                    </div>
                </li>

                <li class="accordion-item">
                    <button class="accordion-item__trigger" type="button" aria-expanded="false" aria-controls="accordion-panel-3" id="accordion-btn-3">
            <span class="accordion-item__icon accordion-item__icon--default accordion-item__icon--public" aria-hidden="true">
                <img src="assets/svg/javni-prostori.svg" width="20" height="20" alt="" />
            </span>
                        <span class="accordion-item__label">Za javne prostore</span>
                        <span class="accordion-item__chevron accordion-item__chevron--down" aria-hidden="true"></span>
                    </button>
                    <div class="accordion-item__content" id="accordion-panel-3" role="region" aria-labelledby="accordion-btn-3" hidden>
                        <p class="accordion-item__description">
                            Kompaktna rješenja prilagođena manjim prostorima s fleksibilnim
                            paketima. Omogućujemo vam da bez dodatnih troškova poboljšate
                            zadovoljstvo zaposlenika uz minimalno održavanje i maksimalnu
                            dostupnost.
                        </p>
                        <p class="accordion-item__stat">
                <span class="accordion-item__stat-icon" aria-hidden="true">
                    <img src="assets/svg/active-users.svg" width="20" height="20" alt="" />
                </span>
                            <span class="accordion-item__stat-text">150+ aktivnih korisnika</span>
                        </p>
                    </div>
                </li>

                <li class="accordion-item">
                    <button class="accordion-item__trigger" type="button" aria-expanded="false" aria-controls="accordion-panel-4" id="accordion-btn-4">
            <span class="accordion-item__icon accordion-item__icon--default accordion-item__icon--fitness" aria-hidden="true">
                <img src="assets/svg/teretane-fitness-centri.svg" width="20" height="20" alt="" />
            </span>
                        <span class="accordion-item__label">Za teretane i fitness centre</span>
                        <span class="accordion-item__chevron accordion-item__chevron--down" aria-hidden="true"></span>
                    </button>
                    <div class="accordion-item__content" id="accordion-panel-4" role="region" aria-labelledby="accordion-btn-4" hidden>
                        <p class="accordion-item__description">
                            Kompaktna rješenja prilagođena manjim prostorima s fleksibilnim
                            paketima. Omogućujemo vam da bez dodatnih troškova poboljšate
                            zadovoljstvo zaposlenika uz minimalno održavanje i maksimalnu
                            dostupnost.
                        </p>
                        <p class="accordion-item__stat">
                <span class="accordion-item__stat-icon" aria-hidden="true">
                    <img src="assets/svg/active-users.svg" width="20" height="20" alt="" />
                </span>
                            <span class="accordion-item__stat-text">150+ aktivnih korisnika</span>
                        </p>
                    </div>
                </li>