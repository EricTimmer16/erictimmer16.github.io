(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vh = window.innerHeight;

  /* ================= Sprachen: DE (Original) · EN · FR =================
     Schlüssel = deutscher Originaltext (innerHTML bzw. Attribut), Wert = [Englisch, Französisch] */
  var D = {
    "Zur Webseite": ["Visit website", "Voir le site"],
    "Presse und Medien.": ["Press and media.", "Presse et médias."],
    "Hier findest du alles für einen Bericht über mich: Texte, Fakten, Fotos und meine Mediadaten.": ["Everything you need for a story about me: texts, facts, photos and my media kit.", "Tout ce qu’il vous faut pour un article sur moi : textes, faits, photos et mon kit média."],
    "Mediadaten herunterladen (PDF)": ["Download media kit (PDF)", "Télécharger le kit média (PDF)"],
    "Medienanfrage senden": ["Send a media request", "Envoyer une demande média"],
    "Biografie": ["Biography", "Biographie"],
    "Über mich in Kürze.": ["About me in brief.", "Moi, en bref."],
    "Kurzversion": ["Short version", "Version courte"],
    "Langversion": ["Long version", "Version longue"],
    "Text kopieren": ["Copy text", "Copier le texte"],
    "Eric Timmer (Jahrgang 2003) ist Karateka aus Sisseln AG und kämpft im Elite-Nationalkader der Swiss Karate Federation in der Kategorie Kumite −60 kg. 2026 wurde er Schweizer Meister und erreichte an der Europameisterschaft in Frankfurt den Viertelfinal. In der WKF-Weltrangliste ist er die Nummer 50 der Welt.": ["Eric Timmer (born 2003) is a karateka from Sisseln, Switzerland, and competes for the Swiss Karate Federation’s senior national team in the kumite −60 kg category. In 2026 he became Swiss champion and reached the quarter-finals at the European Championships in Frankfurt. In the WKF world ranking he is world number 50.", "Eric Timmer (né en 2003) est un karatéka de Sisseln (Argovie) et fait partie de l’équipe nationale seniors de la Swiss Karate Federation en kumité −60 kg. En 2026, il est devenu champion de Suisse et a atteint les quarts de finale des championnats d’Europe à Francfort. Au classement mondial WKF, il est numéro 50 mondial."],
    "Eric Timmer (Jahrgang 2003) stammt aus Sisseln im Fricktal und stand mit sechs Jahren zum ersten Mal beim Karateclub Laufenburg auf der Matte. Schon als Jugendlicher war er international erfolgreich: 2015 wurde er Vize-Weltmeister Kata U14 an der WSKF-WM in Tokio, 2018 gewann er am WSKF World Cup in Dublin dreifach.": ["Eric Timmer (born 2003) comes from Sisseln in the Fricktal region and stepped onto the mat for the first time at the age of six at Karateclub Laufenburg. He was already successful internationally as a youngster: in 2015 he was runner-up in U14 kata at the WSKF World Championships in Tokyo, and in 2018 he won three titles at the WSKF World Cup in Dublin.", "Eric Timmer (né en 2003) vient de Sisseln, dans le Fricktal, et est monté pour la première fois sur le tatami à six ans, au Karateclub Laufenburg. Jeune, il brillait déjà au niveau international : vice-champion du monde de kata U14 aux Mondiaux WSKF de Tokyo en 2015, puis triple vainqueur à la Coupe du monde WSKF de Dublin en 2018."],
    "Heute kämpft er im Kumite −60 kg und trainiert bei Hayabusa Karate-Do Basel. Seit 2023 gehört er zum Elite-Nationalkader der Swiss Karate Federation. Er startete an der Elite-WM 2023 in Budapest, wurde 2024 Fünfter an der U21-Weltmeisterschaft und erreichte 2026 an der Europameisterschaft in Frankfurt den Viertelfinal, sein bisher bestes Elite-Resultat. Im Oktober 2026 wurde er in Sursee Schweizer Meister, nach den Titeln 2019, 2020 und 2022.": ["Today he competes in kumite −60 kg and trains at Hayabusa Karate-Do Basel. He has been part of the Swiss Karate Federation’s senior national team since 2023. He competed at the 2023 senior World Championships in Budapest, finished fifth at the 2024 U21 World Championships and reached the quarter-finals at the 2026 European Championships in Frankfurt, his best senior result so far. In October 2026 he became Swiss champion in Sursee, after his titles in 2019, 2020 and 2022.", "Aujourd’hui, il combat en kumité −60 kg et s’entraîne au Hayabusa Karate-Do Basel. Depuis 2023, il fait partie de l’équipe nationale seniors de la Swiss Karate Federation. Il a participé aux Mondiaux seniors 2023 à Budapest, a terminé cinquième des Mondiaux U21 2024 et a atteint les quarts de finale des championnats d’Europe 2026 à Francfort, son meilleur résultat chez les seniors. En octobre 2026, il est devenu champion de Suisse à Sursee, après ses titres de 2019, 2020 et 2022."],
    "Neben rund zehn Trainings pro Woche macht er seine kaufmännische Lehre (Kaufmann EFZ) bei der Securitas AG, in Zusammenarbeit mit der Sport Academy Zurich. Er wird von Swiss Olympic (Card Bronze) und der Stiftung Schweizer Sporthilfe gefördert. Sein Ziel für 2027: die Top 32 der WKF-Weltrangliste und die Qualifikation für die European Games.": ["Alongside around ten training sessions a week, he is doing his commercial apprenticeship (Swiss Federal VET Diploma) at Securitas AG, in cooperation with Sport Academy Zurich. He is supported by Swiss Olympic (Card Bronze) and the Swiss Sports Aid Foundation. His goal for 2027: the top 32 of the WKF world ranking and qualifying for the European Games.", "En plus d’une dizaine d’entraînements par semaine, il effectue son apprentissage d’employé de commerce (CFC) chez Securitas AG, en collaboration avec la Sport Academy Zurich. Il est soutenu par Swiss Olympic (Card Bronze) et la Fondation de l’Aide sportive suisse. Son objectif pour 2027 : le top 32 du classement mondial WKF et la qualification pour les Jeux européens."],
    "Fakten": ["Facts", "Faits"],
    "Das Wichtigste auf einen Blick.": ["The key facts at a glance.", "L’essentiel en un coup d’œil."],
    "Disziplin": ["Discipline", "Discipline"],
    "Elite-Nationalkader Swiss Karate Federation": ["Swiss Karate Federation senior national team", "Équipe nationale seniors de la Swiss Karate Federation"],
    "Grösste Erfolge": ["Biggest successes", "Plus grands succès"],
    "Viertelfinal EM 2026 · Schweizer Meister 2026": ["Quarter-finals, 2026 Europeans · Swiss champion 2026", "Quarts de finale, Euro 2026 · Champion de Suisse 2026"],
    "Fotos": ["Photos", "Photos"],
    "Bilder für deinen Bericht.": ["Images for your story.", "Des images pour votre article."],
    "Alle Fotos: Kjetil Waber. Du darfst sie für Berichte über mich verwenden, bitte mit dem Vermerk «Foto: Kjetil Waber».": ["All photos: Kjetil Waber. You may use them for stories about me, please credit «Photo: Kjetil Waber».", "Toutes les photos : Kjetil Waber. Vous pouvez les utiliser pour des articles sur moi, avec la mention « Photo : Kjetil Waber »."],
    "Herunterladen": ["Download", "Télécharger"],
    "Wettkampf, Querformat": ["Competition, landscape", "Compétition, format paysage"],
    "EM Frankfurt 2026": ["2026 Europeans, Frankfurt", "Euro 2026, Francfort"],
    "Porträt, Hochformat": ["Portrait, upright", "Portrait, format vertical"],
    "Porträt Nationalkader": ["Portrait, national team", "Portrait, équipe nationale"],
    "U21-WM 2024": ["2024 U21 Worlds", "Mondiaux U21 2024"],
    "Eric Timmer schaut nach dem Punkt nach oben": ["Eric Timmer looking up after a point", "Eric Timmer lève les yeux après un point"],
    "Eric Timmer im Angriff an der Europameisterschaft 2026 in Frankfurt": ["Eric Timmer attacking at the 2026 European Championships in Frankfurt", "Eric Timmer à l’attaque aux championnats d’Europe 2026 à Francfort"],
    "Eric Timmer jubelt an der Schweizermeisterschaft 2026 in Sursee": ["Eric Timmer celebrating at the 2026 Swiss Championships in Sursee", "Eric Timmer exulte aux Championnats de Suisse 2026 à Sursee"],
    "Porträt von Eric Timmer im schwarzen T-Shirt der Swiss Karate Federation": ["Portrait of Eric Timmer in the black Swiss Karate Federation T-shirt", "Portrait d’Eric Timmer avec le t-shirt noir de la Swiss Karate Federation"],
    "Porträt von Eric Timmer in der roten Jacke der Swiss Karate Federation": ["Portrait of Eric Timmer in the red Swiss Karate Federation jacket", "Portrait d’Eric Timmer avec la veste rouge de la Swiss Karate Federation"],
    "Eric Timmer mit erhobenem Arm an der U21-WM 2024 in Venedig": ["Eric Timmer raising his arm at the 2024 U21 World Championships in Venice", "Eric Timmer le bras levé aux Mondiaux U21 2024 à Venise"],
    "Was kommt": ["What’s next", "À venir"],
    "Der Blick nach vorne.": ["Looking ahead.", "Le regard vers l’avant."],
    "Die nächsten Turniere, die nächsten Ziele. Schau live zu, wenn ich auf die Matte gehe.": ["The next tournaments, the next goals. Watch live when I step onto the mat.", "Les prochains tournois, les prochains objectifs. Regardez en direct quand je monte sur le tatami."],
    "12. Januar 2027": ["12 January 2027", "12 janvier 2027"],
    "Eingeladen an die Aargauer Sport-Gala.": ["Invited to the Aargau Sports Gala.", "Invité au Gala du sport argovien."],
    "Der Kanton Aargau ehrt seine erfolgreichsten Sportlerinnen und Sportler. Am 12. Januar wird bekannt, ob ich nominiert bin.": ["The canton of Aargau honours its most successful athletes. On 12 January, I’ll find out whether I’ve been nominated.", "Le canton d’Argovie honore ses sportives et sportifs les plus performants. Le 12 janvier, je saurai si je suis nominé."],
    "Zur Sport-Gala": ["About the gala", "Le gala"],
    "18. Januar 2027": ["18 January 2027", "18 janvier 2027"],
    "Eingeladen an die Basler Sport-Champions.": ["Invited to the Basler Sport-Champions awards.", "Invité aux Basler Sport-Champions."],
    "Der Kanton Basel-Stadt ehrt die erfolgreichen Sportlerinnen und Sportler des vergangenen Jahres.": ["The canton of Basel-Stadt honours the successful athletes of the past year.", "Le canton de Bâle-Ville honore les sportives et sportifs qui se sont distingués l’année passée."],
    "Zu den Sport-Champions": ["About the awards", "La cérémonie"],
    "Ziel 2027": ["Goal for 2027", "Objectif 2027"],
    "Top 32 der Welt.": ["Top 32 in the world.", "Top 32 mondial."],
    "Mit jedem internationalen Turnier sammle ich Weltranglistenpunkte. Mein Ziel für 2027: die Top 32 und die Qualifikation für die European Games.": ["Every international tournament earns me world ranking points. My goal for 2027: the top 32 and qualifying for the European Games.", "Chaque tournoi international me rapporte des points au classement mondial. Mon objectif pour 2027 : le top 32 et la qualification pour les Jeux européens."],
    "Zur Weltrangliste": ["World ranking", "Classement mondial"],
    "Danach geht es weiter.": ["And after that.", "Et ensuite."],
    "<b>Begleite mich auf diesem Weg.</b> Jeder Beitrag hilft mir, an die Turniere zu reisen, die mich nach vorne bringen.": ["<b>Join me on this journey.</b> Every contribution helps me travel to the tournaments that move me forward.", "<b>Accompagnez-moi sur ce chemin.</b> Chaque contribution m’aide à me rendre aux tournois qui me font progresser."],
    "Gönner werden": ["Become a supporter", "Devenir supporter"],
    "Sponsor werden": ["Become a sponsor", "Devenir sponsor"],
    "Meine Geschichte, mein Team, Mentaltraining und Physio": ["My story, my team, mental training and physio", "Mon histoire, mon équipe, préparation mentale et physio"],
    "Unterstütze mich schon ab CHF 50": ["Support me from CHF 50", "Soutenez-moi dès CHF 50"],
    "Unterstütze meinen Weg": ["Support my journey", "Soutenir mon parcours"],
    "Mein Team": ["My team", "Mon équipe"],
    "Shotokan-Verband": ["Shotokan federation", "Fédération Shotokan"],
    "Swiss Shotokan Karate Federation": ["Swiss Shotokan Karate Federation", "Swiss Shotokan Karate Federation"],
    "Mein Verband im Shotokan-Karate, meiner Stilrichtung.": ["My federation in Shotokan karate, my style.", "Ma fédération de karaté Shotokan, mon style."],
    "Warum ein Gönnerclub?": ["Why a supporters’ club?", "Pourquoi un club des supporters ?"],
    "Darum zählt deine Unterstützung.": ["Why your support matters.", "Pourquoi votre soutien compte."],
    "Karate ist kein Profisport.": ["Karate isn’t a professional sport.", "Le karaté n’est pas un sport professionnel."],
    "Im Karate gibt es keine grossen Preisgelder und kaum Fernsehgeld. Wer an die Weltspitze will, bezahlt vieles selbst.": ["Karate has no big prize money and hardly any TV money. If you want to reach the top, you pay for a lot yourself.", "Le karaté n’offre ni grosses primes ni droits TV importants. Pour viser le sommet mondial, on paie beaucoup de sa poche."],
    "Sport und Lehre zugleich.": ["Sport and apprenticeship at once.", "Sport et apprentissage en même temps."],
    "Ich trainiere rund zehnmal pro Woche und mache daneben meine KV-Lehre. Für Reisen an internationale Turniere bleibt da wenig übrig.": ["I train around ten times a week while doing my commercial apprenticeship. That leaves little for travel to international tournaments.", "Je m’entraîne une dizaine de fois par semaine tout en faisant mon apprentissage d’employé de commerce. Il reste peu pour les voyages vers les tournois internationaux."],
    "Ein klares Ziel.": ["A clear goal.", "Un objectif clair."],
    "Die Top 32 der Welt und die European Games 2027. Dafür brauche ich Punkte, und die gibt es nur an internationalen Turnieren.": ["The world’s top 32 and the 2027 European Games. For that I need points, and you only get them at international tournaments.", "Le top 32 mondial et les Jeux européens 2027. Pour cela, il me faut des points, et on ne les obtient que dans les tournois internationaux."],
    "Du bist mit dabei.": ["You’re part of it.", "Vous en faites partie."],
    "Als Gönner bist du nah dran: mit Updates, einem persönlichen Dankeschön und dem guten Gefühl, Teil dieses Wegs zu sein.": ["As a supporter, you’re close to the action: with updates, a personal thank-you and the good feeling of being part of this journey.", "En tant que supporter, vous êtes aux premières loges : des nouvelles, un merci personnel et le plaisir de faire partie de ce parcours."],
    "So wird deine Firma sichtbar.": ["How your company gets seen.", "Comment votre entreprise gagne en visibilité."],
    "Auf der Matte, unterwegs und online: Wähle, was zu deiner Firma passt, oder kombiniere mehrere Möglichkeiten.": ["On the mat, on the road and online: choose what suits your company, or combine several options.", "Sur le tatami, en déplacement et en ligne : choisissez ce qui convient à votre entreprise, ou combinez plusieurs options."],
    "Auf der Matte und unterwegs": ["On the mat and on the road", "Sur le tatami et en déplacement"],
    "Online und auf Social Media": ["Online and on social media", "En ligne et sur les réseaux sociaux"],
    "Skizze einer Kamera, die dein Produkt filmt": ["Sketch of a camera filming your product", "Croquis d’une caméra qui filme votre produit"],
    "Produktplatzierung": ["Product placement", "Placement de produit"],
    "Dein Produkt in meinem Alltag als Athlet: im Training, auf Reisen und an Turnieren. Echt und glaubwürdig in Fotos und Videos.": ["Your product in my everyday life as an athlete: in training, on the road and at tournaments. Genuine and credible in photos and videos.", "Votre produit dans mon quotidien d’athlète : à l’entraînement, en voyage et en compétition. Authentique et crédible, en photos et en vidéos."],
    "Skizze meiner Webseite mit Platz für dein Logo": ["Sketch of my website with space for your logo", "Croquis de mon site avec de la place pour votre logo"],
    "Auf meiner Webseite": ["On my website", "Sur mon site"],
    "Dein Logo mit Link zu deiner Firma auf erictimmer.ch, auf der Partner-Seite und auf der Startseite.": ["Your logo with a link to your company on erictimmer.ch, on the partners page and on the home page.", "Votre logo avec un lien vers votre entreprise sur erictimmer.ch, sur la page partenaires et sur la page d’accueil."],
    "Skizze eines Instagram-Beitrags mit deiner Firma": ["Sketch of an Instagram post featuring your company", "Croquis d’une publication Instagram avec votre entreprise"],
    "Instagram und Social Media": ["Instagram and social media", "Instagram et réseaux sociaux"],
    "Posts, Stories und Reels auf @ericsskf mit über 12'000 Followern. Ich stelle dein Produkt persönlich vor und markiere deine Firma.": ["Posts, stories and reels on @ericsskf with over 12,000 followers. I present your product personally and tag your company.", "Publications, stories et reels sur @ericsskf, avec plus de 12 000 abonnés. Je présente votre produit personnellement et j’identifie votre entreprise."],
    "<b>Ab CHF 1000</b> kommt dein Logo auf mein Gi, meinen Rucksack oder meine Nationalkader-Tasche. Produktplatzierung, Webseite und Social Media gibt es einzeln oder als Paket. Die Details besprechen wir persönlich.": ["<b>From CHF 1000</b>, your logo goes on my gi, my backpack or my national team bag. Product placement, website and social media are available individually or as a package. We’ll discuss the details in person.", "<b>Dès CHF 1000</b>, votre logo figure sur mon kimono, mon sac à dos ou mon sac de l’équipe nationale. Placement de produit, site web et réseaux sociaux sont proposés séparément ou en pack. Nous discuterons des détails en personne."],
    "Hauptnavigation": ["Main navigation", "Navigation principale"],
    "Highlights": ["Highlights", "Temps forts"],
    "Galerie": ["Gallery", "Galerie"],
    "Karriere": ["Career", "Carrière"],
    "Team": ["Team", "Équipe"],
    "Partner": ["Partners", "Partenaires"],
    "Kontakt": ["Contact", "Contact"],
    "Karate · Kumite −60 kg · Schweizer Nationalkader": ["Karate · Kumite −60 kg · Swiss National Team", "Karaté · Kumité −60 kg · Équipe nationale suisse"],
    "Präzision statt Kraft.": ["Precision over power.", "La précision avant la force."],
    "Ich bin Eric, Karateka aus Sisseln. Viertelfinal an der Europameisterschaft 2026, Nummer 50 der Welt. Mein nächstes Ziel: <b>die Top 32</b>.": ["I’m Eric, a karateka from Sisseln. Quarter-finalist at the 2026 European Championships, world number 50. My next goal: <b>the top 32</b>.", "Je suis Eric, karatéka de Sisseln. Quart de finale aux Championnats d’Europe 2026, numéro 50 mondial. Mon prochain objectif : <b>le top 32</b>."],
    "Highlights ansehen": ["See the highlights", "Voir les temps forts"],
    "Alle Partner ansehen": ["See all partners", "Voir tous les partenaires"],
    "Partner werden": ["Become a partner", "Devenir partenaire"],
    "Film": ["Film", "Film"],
    "Mein Weg.<br><span class=\"red\">In Bewegung.</span>": ["My journey.<br><span class=\"red\">In motion.</span>", "Mon parcours.<br><span class=\"red\">En mouvement.</span>"],
    "Ausschnitte aus Training und Turnieren, direkt von meinem Instagram.": ["Clips from training and competitions, straight from my Instagram.", "Des extraits d’entraînements et de compétitions, directement depuis mon Instagram."],
    "Mai 2026": ["May 2026", "Mai 2026"],
    "Oktober 2025": ["October 2025", "Octobre 2025"],
    "September 2026": ["September 2026", "Septembre 2026"],
    "September 2025": ["September 2025", "Septembre 2025"],
    "3 Wochen bis zur EM.": ["3 weeks to the Europeans.", "À 3 semaines des championnats d’Europe."],
    "WM-Quali Paris 2025.": ["Worlds qualifier, Paris 2025.", "Qualification mondiale, Paris 2025."],
    "Mein Top-Video.": ["My top video.", "Ma vidéo phare."],
    "Fokus vor dem Kampf.": ["Focus before the fight.", "Concentration avant le combat."],
    "Letzte Series A des Jahres.": ["Last Series A of the year.", "Dernière Series A de l’année."],
    "Karate oder Hip-Hop?": ["Karate or hip-hop?", "Karaté ou hip-hop ?"],
    "Die Videos öffnen sich auf Instagram.": ["The videos open on Instagram.", "Les vidéos s’ouvrent sur Instagram."],
    "Alle Videos auf Instagram": ["All videos on Instagram", "Toutes les vidéos sur Instagram"],
    "Weltrang": ["World ranking", "Rang mondial"],
    "Kämpfe international": ["International bouts", "Combats internationaux"],
    "SKF-Goldmedaillen": ["SKF gold medals", "Médailles d’or SKF"],
    "Jahre Karate": ["Years of karate", "Années de karaté"],
    "WKF-Weltrangliste · Elite Kumite −60 kg": ["WKF World Ranking · Senior Kumite −60 kg", "Classement mondial WKF · Kumité seniors −60 kg"],
    "Nr.": ["No.", "N°"],
    "840 Ranglistenpunkte · Stand Dezember 2026": ["840 ranking points · as of December 2026", "840 points au classement · mise à jour : décembre 2026"],
    "Viertelfinal": ["Quarter-final", "Quart de finale"],
    "EM 2026 in Frankfurt, bestes Elite-Resultat": ["2026 European Championships in Frankfurt, best senior result", "Championnats d’Europe 2026 à Francfort, meilleur résultat chez les seniors"],
    "5. Platz": ["5th place", "5<sup>e</sup> place"],
    "U21-Weltmeisterschaft 2024 in Venedig": ["2024 U21 World Championships in Venice", "Championnats du monde U21 2024 à Venise"],
    "<span class=\"count\" data-to=\"69\">69</span> Kämpfe": ["<span class=\"count\" data-to=\"69\">69</span> bouts", "<span class=\"count\" data-to=\"69\">69</span> combats"],
    "auf internationaler WKF-Ebene": ["at international WKF level", "au niveau international WKF"],
    "Die grössten Momente.": ["The biggest moments.", "Les plus grands moments."],
    "Zurück": ["Back", "Précédent"],
    "Weiter": ["Next", "Suivant"],
    "Highlights, seitlich wischen": ["Highlights, swipe sideways", "Temps forts, faire défiler sur le côté"],
    "Mai 2026 · Frankfurt": ["May 2026 · Frankfurt", "Mai 2026 · Francfort"],
    "Viertelfinal an der Europameisterschaft": ["Quarter-final at the European Championships", "Quart de finale aux Championnats d’Europe"],
    "Mein bisher stärkstes Resultat bei der Elite. Zwei Siege gegen Europas Spitze, 270 Weltranglistenpunkte.": ["My best senior result so far. Two wins against Europe’s best, 270 world ranking points.", "Mon meilleur résultat chez les seniors à ce jour. Deux victoires face à l’élite européenne, 270 points au classement mondial."],
    "«I will get that medal.»": ["“I will get that medal.”", "« I will get that medal. »"],
    "EM<small>Top 8 Europas</small>": ["Top 8<small>in Europe</small>", "Top 8<small>en Europe</small>"],
    "Fotos ansehen": ["View photos", "Voir les photos"],
    "August 2026 · Basel": ["August 2026 · Basel", "Août 2026 · Bâle"],
    "Sieg an den Basel Open Masters": ["Winner of the Basel Open Masters", "Victoire aux Basel Open Masters"],
    "Turniersieg im Kumite in Basel, der Stadt meines Vereins. Ganz oben auf dem Podest.": ["A kumite tournament win in Basel, my club’s home city. Top of the podium.", "Victoire en kumité à Bâle, la ville de mon club. Tout en haut du podium."],
    "1.<small>Platz Kumite</small>": ["1st<small>place, kumite</small>", "1<sup>re</sup><small>place en kumité</small>"],
    "Juli 2026 · Guadalajara, Mexiko": ["July 2026 · Guadalajara, Mexico", "Juillet 2026 · Guadalajara, Mexique"],
    "Drei Siege in der Karate-1-Serie und mit 275 Punkten mein bisher punktestärkstes Turnier bei der Elite.": ["Three wins on the Karate 1 circuit and, with 275 points, my highest-scoring senior tournament so far.", "Trois victoires sur le circuit Karate 1 et, avec 275 points, le tournoi qui m’a rapporté le plus de points chez les seniors."],
    "3<small>Siege in Mexiko</small>": ["3<small>wins in Mexico</small>", "3<small>victoires au Mexique</small>"],
    "Oktober 2024 · Venedig": ["October 2024 · Venice", "Octobre 2024 · Venise"],
    "5. Platz an der U21-Weltmeisterschaft": ["5th place at the U21 World Championships", "5<sup>e</sup> place aux Championnats du monde U21"],
    "Vier Siege an der WM und das beste Schweizer Kumite-Resultat des Turniers. Danach erstmals in den Top 10 der U21-Weltrangliste.": ["Four wins at the Worlds and the best Swiss kumite result of the event. Afterwards, I broke into the top 10 of the U21 world ranking for the first time.", "Quatre victoires aux Mondiaux et le meilleur résultat suisse en kumité. Ensuite, je suis entré pour la première fois dans le top 10 du classement mondial U21."],
    "5.<small>Platz weltweit, U21</small>": ["5th<small>in the world, U21</small>", "5<sup>e</sup><small>mondial, U21</small>"],
    "2025 · Schweiz": ["2025 · Switzerland", "2025 · Suisse"],
    "Schweizer Vizemeister": ["Swiss runner-up", "Vice-champion suisse"],
    "Nach einem gebrochenen Finger zurückgekommen und aufs Podest der Schweizermeisterschaft gekämpft.": ["Came back from a broken finger and fought my way onto the podium at the Swiss Championships.", "Revenu d’une fracture du doigt, je me suis battu jusqu’au podium des Championnats de Suisse."],
    "2.<small>Platz Schweizermeisterschaft</small>": ["2nd<small>Swiss Championships</small>", "2<sup>e</sup><small>Championnats de Suisse</small>"],
    "Oktober 2025 · Kuala Lumpur": ["October 2025 · Kuala Lumpur", "Octobre 2025 · Kuala Lumpur"],
    "Karate 1 Series A Malaysia": ["Karate 1 Series A Malaysia", "Karate 1 Series A Malaisie"],
    "Drei Siege in Kuala Lumpur, dazu ein Trainingslager mit dem Olympia-Team in Malaysia.": ["Three wins in Kuala Lumpur, plus a training camp with the Olympic team in Malaysia.", "Trois victoires à Kuala Lumpur, ainsi qu’un camp d’entraînement avec l’équipe olympique en Malaisie."],
    "3<small>Siege in Asien</small>": ["3<small>wins in Asia</small>", "3<small>victoires en Asie</small>"],
    "Oktober 2023 · Budapest": ["October 2023 · Budapest", "Octobre 2023 · Budapest"],
    "Erste Elite-Weltmeisterschaft": ["First senior World Championships", "Premiers Championnats du monde seniors"],
    "EM-Debüt und WM-Selektion bei den Erwachsenen im selben Jahr. Gleichzeitig im Junioren- und im Elite-Nationalkader.": ["Senior European debut and selection for the Worlds in the same year. Part of both the junior and the senior national team at the same time.", "Débuts aux Championnats d’Europe et sélection pour les Mondiaux chez les seniors, la même année. Membre à la fois du cadre national juniors et du cadre élite."],
    "WM<small>Elite-Debüt</small>": ["Worlds<small>senior debut</small>", "Mondiaux<small>débuts seniors</small>"],
    "August 2015 · Tokio": ["August 2015 · Tokyo", "Août 2015 · Tokyo"],
    "Vize-Weltmeister mit elf Jahren": ["World runner-up at the age of eleven", "Vice-champion du monde à onze ans"],
    "Silber im Kata an der WSKF-Weltmeisterschaft in Japan. Der Moment, in dem alles angefangen hat.": ["Silver in kata at the WSKF World Championships in Japan. The moment it all began.", "Argent en kata aux Championnats du monde WSKF au Japon. Le moment où tout a commencé."],
    "2.<small>Platz Kata U14</small>": ["2nd<small>kata U14</small>", "2<sup>e</sup><small>kata U14</small>"],
    "Ganz nah dran.": ["Up close.", "Au plus près."],
    "Fotos von meinen Turnieren. <b>Zum Vergrössern auf ein Foto tippen.</b>": ["Photos from my tournaments. <b>Tap a photo to enlarge it.</b>", "Photos de mes tournois. <b>Touchez une photo pour l’agrandir.</b>"],
    "Turnier wählen": ["Choose a tournament", "Choisir un tournoi"],
    "EM Frankfurt": ["Europeans Frankfurt", "Europe Francfort"],
    "61. Europameisterschaft, Mai 2026 · Viertelfinal, Kumite −60 kg": ["61st European Championships, May 2026 · Quarter-final, kumite −60 kg", "61<sup>es</sup> Championnats d’Europe, mai 2026 · Quart de finale, kumité −60 kg"],
    "Basel Open Masters, August 2026 · 1. Platz Kumite": ["Basel Open Masters, August 2026 · 1st place, kumite", "Basel Open Masters, août 2026 · 1<sup>re</sup> place en kumité"],
    "Swiss Karate League Züri Oberland, Gossau ZH · September 2026 · 1. Platz": ["Swiss Karate League Züri Oberland, Gossau ZH · September 2026 · 1st place", "Swiss Karate League Züri Oberland, Gossau ZH · septembre 2026 · 1<sup>re</sup> place"],
    "Eric Timmer konzentriert vor dem Kampf, Kopfhörer im Ohr": ["Eric Timmer focused before the bout, earphones in", "Eric Timmer concentré avant le combat, écouteurs dans les oreilles"],
    "Eric fixiert seinen Gegner auf der Matte": ["Eric stares down his opponent on the mat", "Eric fixe son adversaire sur le tatami"],
    "Eric in Kampfstellung, auf Distanz zum Gegner": ["Eric in fighting stance, keeping his opponent at a distance", "Eric en garde, à distance de son adversaire"],
    "Eric schreit nach dem Kampf an der EM in Frankfurt": ["Eric lets out a shout after his bout at the European Championships in Frankfurt", "Eric pousse un cri après son combat aux Championnats d’Europe de Francfort"],
    "Hoher Fusstritt von Eric": ["High kick by Eric", "Coup de pied haut d’Eric"],
    "Eric trifft mit einem Fusstritt": ["Eric lands a kick", "Eric touche d’un coup de pied"],
    "Eric bringt seinen Gegner zu Boden": ["Eric takes his opponent down", "Eric amène son adversaire au sol"],
    "Lauter Schrei nach dem Wurf": ["A loud shout after the takedown", "Un cri puissant après la projection"],
    "Der Kampfrichter zeigt auf Eric, der jubelt": ["The referee points to Eric as he celebrates", "L’arbitre désigne Eric, qui exulte"],
    "Eric jubelt nach einem Treffer": ["Eric celebrates after scoring", "Eric exulte après un point"],
    "Eric jubelt in der letzten Sekunde des Kampfes": ["Eric celebrates in the final second of the bout", "Eric exulte dans la dernière seconde du combat"],
    "Eric jubelt mit geballten Fäusten": ["Eric celebrates with clenched fists", "Eric exulte, poings serrés"],
    "Drehkick von Eric gegen seinen Gegner aus Georgien": ["Spinning kick by Eric against his Georgian opponent", "Coup de pied retourné d’Eric contre son adversaire géorgien"],
    "Eric mit seinem Coach an der Matte": ["Eric with his coach at the mat", "Eric avec son coach au bord du tatami"],
    "Eric mit gesenktem Kopf auf dem Stuhl": ["Eric on the chair, head bowed", "Eric sur la chaise, tête baissée"],
    "Eric und sein Coach nach dem Kampf": ["Eric and his coach after the bout", "Eric et son coach après le combat"],
    "Stirn an Stirn mit dem Coach": ["Forehead to forehead with his coach", "Front contre front avec son coach"],
    "Der Coach hält Erics Gesicht in beiden Händen": ["The coach holds Eric’s face in both hands", "Le coach tient le visage d’Eric entre ses mains"],
    "Eric mit dem Pokal für den 1. Platz Kumite": ["Eric with the trophy for 1st place in kumite", "Eric avec le trophée de la 1re place en kumité"],
    "Eric im Angriff gegen seinen Gegner": ["Eric attacking his opponent", "Eric à l’attaque contre son adversaire"],
    "Eric punktet mit einem Fauststoss und schreit": ["Eric scores with a punch and shouts", "Eric marque d’un coup de poing et crie"],
    "Fusstritt zum Kopf im Halbfinal": ["Kick to the head in the semi-final", "Coup de pied à la tête en demi-finale"],
    "Siegerehrung mit den Medaillengewinnern": ["Award ceremony with the medallists", "Remise des prix avec les médaillés"],
    "Eric mit dem Siegerpokal vor dem Basler Rheinpanorama": ["Eric with the winner’s trophy, the Rhine and the Basel skyline behind him", "Eric avec le trophée du vainqueur, le Rhin et Bâle en arrière-plan"],
    "Eric mit seiner Medaille an der Swiss Karate League": ["Eric with his medal at the Swiss Karate League", "Eric avec sa médaille à la Swiss Karate League"],
    "Eric jubelt nach einem Punkt auf Tatami 6": ["Eric celebrates a point on tatami 6", "Eric exulte après un point sur le tatami 6"],
    "Schlagabtausch im Kumite": ["Trading blows in kumite", "Échange de coups en kumité"],
    "Jubel nach einem Yuko": ["Celebrating a yuko", "Joie après un yuko"],
    "Eric umarmt einen Karateka nach dem Kampf": ["Eric hugs a karateka after the bout", "Eric serre un karatéka dans ses bras après le combat"],
    "Siegerehrung an der Swiss Karate League Züri Oberland": ["Award ceremony at the Swiss Karate League Züri Oberland", "Remise des prix à la Swiss Karate League Züri Oberland"],
    "Alle Fotos:": ["All photos:", "Toutes les photos :"],
    "Vergrössertes Foto": ["Enlarged photo", "Photo agrandie"],
    "Schliessen": ["Close", "Fermer"],
    "Vorheriges Foto": ["Previous photo", "Photo précédente"],
    "Nächstes Foto": ["Next photo", "Photo suivante"],
    "Weltrangliste": ["World ranking", "Classement mondial"],
    "Platz 50. Und weiter nach oben.": ["No. 50. And still climbing.", "50<sup>e</sup> place. Et ce n’est pas fini."],
    "Die WKF-Rangliste zählt die Resultate der letzten zwei Jahre. 2026 habe ich bei der Elite so viele Punkte geholt wie in keiner Saison zuvor.": ["The WKF ranking counts results from the last two years. In 2026 I scored more senior points than in any season before.", "Le classement WKF tient compte des résultats des deux dernières années. En 2026, j’ai récolté chez les seniors plus de points que lors de n’importe quelle saison précédente."],
    "Elite Kumite −60 kg": ["Senior kumite −60 kg", "Kumité seniors −60 kg"],
    "Position in der Weltrangliste, Platz 1 bis 100": ["World ranking position, places 1 to 100", "Position au classement mondial, places 1 à 100"],
    "Ziel: Top 32": ["Goal: top 32", "Objectif : top 32"],
    "Heute: Nr. 50": ["Today: No. 50", "Aujourd’hui : n° 50"],
    "Punkte 2026 nach Turnier": ["2026 points by tournament", "Points 2026 par tournoi"],
    "Aktuell gewertete Weltranglistenpunkte": ["World ranking points currently counting", "Points actuellement pris en compte au classement mondial"],
    "Frankfurt (GER), Europameisterschaft": ["Frankfurt (GER), European Championships", "Francfort (GER), Championnats d’Europe"],
    "Tbilisi (GEO), Karate 1": ["Tbilisi (GEO), Karate 1", "Tbilissi (GEO), Karate 1"],
    "A Coruña (ESP), Karate 1": ["A Coruña (ESP), Karate 1", "La Corogne (ESP), Karate 1"],
    "Salzburg (AUT), Karate 1": ["Salzburg (AUT), Karate 1", "Salzbourg (AUT), Karate 1"],
    "Vom Fricktal auf die Weltbühne.": ["From the Fricktal to the world stage.", "Du Fricktal à la scène mondiale."],
    "Viertelfinal an der Europameisterschaft in Frankfurt <span>· bestes Elite-Resultat</span>": ["Quarter-final at the European Championships in Frankfurt <span>· best senior result</span>", "Quart de finale aux Championnats d’Europe à Francfort <span>· meilleur résultat chez les seniors</span>"],
    "Karate 1 Series A in Guadalajara, Mexiko <span>· 3 Siege</span>": ["Karate 1 Series A in Guadalajara, Mexico <span>· 3 wins</span>", "Karate 1 Series A à Guadalajara, Mexique <span>· 3 victoires</span>"],
    "Sieg an den Basel Open Masters <span>· 1. Platz Kumite</span>": ["Winner of the Basel Open Masters <span>· 1st place, kumite</span>", "Victoire aux Basel Open Masters <span>· 1<sup>re</sup> place en kumité</span>"],
    "Sieg an der Swiss Karate League Züri Oberland in Gossau <span>· 1. Platz</span>": ["Win at the Swiss Karate League Züri Oberland in Gossau <span>· 1st place</span>", "Victoire à la Swiss Karate League Züri Oberland à Gossau <span>· 1<sup>re</sup> place</span>"],
    "Karate 1 Series A in Tbilisi, A Coruña und Salzburg": ["Karate 1 Series A in Tbilisi, A Coruña and Salzburg", "Karate 1 Series A à Tbilissi, La Corogne et Salzbourg"],
    "Schweizer Vizemeister <span>· Comeback nach Fingerbruch</span>": ["Swiss runner-up <span>· after coming back from a broken finger</span>", "Vice-champion suisse <span>· retour après une fracture du doigt</span>"],
    "Karate 1 Series A in Kuala Lumpur <span>· 3 Siege</span>": ["Karate 1 Series A in Kuala Lumpur <span>· 3 wins</span>", "Karate 1 Series A à Kuala Lumpur <span>· 3 victoires</span>"],
    "Trainingslager mit dem Olympia-Team in Malaysia": ["Training camp with the Olympic team in Malaysia", "Camp d’entraînement avec l’équipe olympique en Malaisie"],
    "Europameisterschaft in Yerevan, Armenien": ["European Championships in Yerevan, Armenia", "Championnats d’Europe à Erevan, Arménie"],
    "WM-Qualifikation in Paris <span>· nur knapp verpasst</span>": ["World Championships qualifier in Paris <span>· just missed out</span>", "Qualification mondiale à Paris <span>· manquée de peu</span>"],
    "5. Platz an der U21-Weltmeisterschaft in Venedig <span>· erstmals Top 10 U21</span>": ["5th place at the U21 World Championships in Venice <span>· first time in the U21 top 10</span>", "5<sup>e</sup> place aux Championnats du monde U21 à Venise <span>· premier top 10 U21</span>"],
    "U21-Europameisterschaft in Tbilisi, Georgien": ["U21 European Championships in Tbilisi, Georgia", "Championnats d’Europe U21 à Tbilissi, Géorgie"],
    "U21-Europameisterschaft in Zypern": ["U21 European Championships in Cyprus", "Championnats d’Europe U21 à Chypre"],
    "9. Platz an der Europameisterschaft in Zadar, Kroatien": ["9th place at the European Championships in Zadar, Croatia", "9<sup>e</sup> place aux Championnats d’Europe à Zadar, Croatie"],
    "Europameisterschaft in Zadar, Kroatien": ["European Championships in Zadar, Croatia", "Championnats d’Europe à Zadar, Croatie"],
    "Karate 1 Series A in Salzburg": ["Karate 1 Series A in Salzburg", "Karate 1 Series A à Salzbourg"],
    "Elite-Weltmeisterschaft in Budapest": ["Senior World Championships in Budapest", "Championnats du monde seniors à Budapest"],
    "EM-Debüt bei der Elite in Guadalajara, Spanien": ["Senior European Championships debut in Guadalajara, Spain", "Débuts aux Championnats d’Europe seniors à Guadalajara, Espagne"],
    "Gleichzeitig im Junioren- und im Elite-Nationalkader": ["In the junior and senior national teams at the same time", "Membre à la fois des cadres nationaux juniors et seniors"],
    "Erste Starts in der Karate-1-Serie bei der Elite <span>· Türkei und Indonesien</span>": ["First senior Karate 1 events <span>· Turkey and Indonesia</span>", "Premières compétitions Karate 1 chez les seniors <span>· Turquie et Indonésie</span>"],
    "Vize-Weltmeister Kata U14 an der WSKF-WM in Tokio": ["World runner-up in kata U14 at the WSKF Worlds in Tokyo", "Vice-champion du monde de kata U14 aux Mondiaux WSKF à Tokyo"],
    "Start": ["Start", "Débuts"],
    "Mit sechs Jahren erstes Training beim Karateclub Laufenburg": ["First training session at Karateclub Laufenburg, aged six", "Premier entraînement à six ans au Karateclub Laufenburg"],
    "Niemand gewinnt allein.": ["Nobody wins alone.", "Personne ne gagne seul."],
    "Rund zehn Trainings pro Woche, dazu Mentaltraining, Physio und eine kaufmännische Lehre. Das geht nur mit diesen Menschen und Orten.": ["Around ten training sessions a week, plus mental training, physio and a commercial apprenticeship. That’s only possible thanks to these people and places.", "Une dizaine d’entraînements par semaine, plus la préparation mentale, la physio et un apprentissage commercial. Sans ces personnes et ces lieux, ce ne serait pas possible."],
    "Verein": ["Club", "Club"],
    "Heimatverein": ["Home club", "Club d’origine"],
    "Verband": ["Federation", "Fédération"],
    "Trainer": ["Coaches", "Entraîneurs"],
    "Mentalcoach": ["Mental coach", "Coach mental"],
    "Physiotherapie": ["Physiotherapy", "Physiothérapie"],
    "Ausbildung": ["Education", "Formation"],
    "Fotografie": ["Photography", "Photographie"],
    "Mein Trainingsort für die Wettkampfvorbereitung.": ["Where I train for competition.", "Mon lieu d’entraînement pour préparer les compétitions."],
    "Hier habe ich mit sechs Jahren angefangen.": ["Where I started at the age of six.", "C’est ici que j’ai commencé, à six ans."],
    "Mitglied des Elite-Nationalkaders.": ["Member of the senior national team.", "Membre du cadre national élite."],
    "Sie begleiten mich seit Jahren bei jedem Schritt.": ["They have been with me every step of the way for years.", "Ils m’accompagnent à chaque étape depuis des années."],
    "Hat mir geholfen, unter Druck ruhig zu bleiben.": ["Helped me stay calm under pressure.", "M’a aidé à rester calme sous pression."],
    "Physio Henrich hält meinen Körper wettkampfbereit.": ["Physio Henrich keeps my body ready to compete.", "Physio Henrich garde mon corps prêt pour la compétition."],
    "KV-Lehre mit der Sport Academy Zurich": ["Commercial apprenticeship with Sport Academy Zurich", "Apprentissage commercial avec la Sport Academy Zurich"],
    "Kaufmann EFZ Dienstleistung und Administration, praktischer Teil bei der Securitas AG. Spitzensport und Beruf unter einem Dach.": ["Commercial apprenticeship (Swiss Federal VET Diploma, Services and Administration), with on-the-job training at Securitas AG. Top-level sport and career, combined.", "Employé de commerce CFC (Services et administration), avec la formation pratique chez Securitas AG. Sport de haut niveau et métier réunis."],
    "Fotos und Videos von meinen Wettkämpfen.": ["Photos and videos of my competitions.", "Photos et vidéos de mes compétitions."],
    "Danke für euren Support.": ["Thank you for your support.", "Merci pour votre soutien."],
    "Schweizer Sporthilfe": ["Swiss Sports Aid", "Aide sportive suisse"],
    "Förderung": ["Funding", "Soutien"],
    "Ausrüstung": ["Equipment", "Équipement"],
    "Markenbotschafter": ["Brand ambassador", "Ambassadeur de marque"],
    "Kampfsport-Fachhandel": ["Martial arts retailer", "Magasin spécialisé en arts martiaux"],
    "Mentaltraining": ["Mental training", "Préparation mentale"],
    "Startseite": ["Home", "Accueil"],
    "Erfolge": ["Achievements", "Palmarès"],
    "Menü": ["Menu", "Menu"],
    "Seiten": ["Pages", "Pages"],
    "Entdecke mehr": ["Discover more", "Découvrez-en plus"],
    "Alles über mich.": ["All about me.", "Tout sur moi."],
    "Highlights, Weltrangliste und Karriere": ["Highlights, world ranking and career", "Temps forts, classement mondial et carrière"],
    "Fotos von meinen Turnieren, von 2015 bis heute": ["Photos from my tournaments, from 2015 to today", "Photos de mes tournois, de 2015 à aujourd’hui"],
    "Mentalcoach, Physio und Verein": ["Mental coach, physio and club", "Coach mental, physio et club"],
    "Die Firmen und Institutionen hinter mir": ["The companies and institutions behind me", "Les entreprises et institutions qui me soutiennent"],
    "Unterstütze mich ab CHF 50": ["Support me from CHF 50", "Soutenez-moi dès CHF 50"],
    "Ansehen": ["View", "Voir"],
    "Gönnerclub": ["Supporters’ club", "Club des supporters"],
    "Werde Teil meines Gönnerclubs.": ["Join my supporters’ club.", "Rejoignez mon club des supporters."],
    "Turniere im Ausland, Trainingslager und Ausrüstung kosten viel Geld. Neben meiner Lehre ist jeder Beitrag eine echte Hilfe auf dem Weg an die Weltspitze. Mit deiner Unterstützung wirst du Teil dieses Wegs.": ["Tournaments abroad, training camps and equipment are expensive. Alongside my apprenticeship, every contribution makes a real difference on my way to the top. With your support, you become part of that journey.", "Les tournois à l’étranger, les camps d’entraînement et l’équipement coûtent cher. Comme je suis encore en apprentissage, chaque contribution m’aide vraiment sur la route du sommet mondial. Avec votre soutien, vous faites partie de cette aventure."],
    "Stufe wählen": ["Choose a tier", "Choisissez un niveau"],
    "Kleiner Zustupf": ["A little boost", "Petit coup de pouce"],
    "einmalig": ["one-off", "unique"],
    "pro Jahr": ["per year", "par an"],
    "Ein persönliches Dankeschön von mir": ["A personal thank-you from me", "Un remerciement personnel de ma part"],
    "Mitglied im Gönnerclub<br>Signierte Autogrammkarte": ["Member of the supporters’ club<br>Signed autograph card", "Membre du club des supporters<br>Carte autographe dédicacée"],
    "Silber": ["Silver", "Argent"],
    "Gold": ["Gold", "Or"],
    "Auswählen": ["Select", "Choisir"],
    "Deine Wahl": ["Your choice", "Votre choix"],
    "Wähle oben eine Stufe.": ["Choose a tier above.", "Choisissez un niveau ci-dessus."],
    "Jetzt anmelden": ["Sign up now", "S’inscrire maintenant"],
    "Nachricht schreiben": ["Write a message", "Écrire un message"],
    "Schreib mir": ["Write to me", "Écrivez-moi"],
    "Ich melde mich so schnell wie möglich bei dir.": ["I’ll get back to you as soon as possible.", "Je vous réponds dès que possible."],
    "Name": ["Name", "Nom"],
    "E-Mail": ["Email", "E-mail"],
    "Thema": ["Topic", "Sujet"],
    "Medien": ["Media", "Médias"],
    "Training": ["Training", "Entraînement"],
    "Anderes": ["Other", "Autre"],
    "Nachricht": ["Message", "Message"],
    "Nachricht senden": ["Send message", "Envoyer le message"],
    "Deine Nachricht wird über den Formular-Dienst Web3Forms an mein E-Mail-Postfach weitergeleitet.": ["Your message is forwarded to my inbox via the form service Web3Forms.", "Votre message est transmis à ma boîte e-mail via le service de formulaires Web3Forms."],
    "Danke!": ["Thank you!", "Merci !"],
    "Deine Nachricht ist unterwegs. Ich melde mich bald bei dir.": ["Your message is on its way. I’ll get back to you soon.", "Votre message est en route. Je vous réponds bientôt."],
    "Schreib mir deinen Namen und deine Adresse, damit ich mich persönlich bei dir bedanken kann.": ["Include your name and address so I can thank you personally.", "Indiquez votre nom et votre adresse pour que je puisse vous remercier personnellement."],
    "Oder direkt an": ["Or write directly to", "Ou directement à"],
    "Bezahlen": ["Payment", "Paiement"],
    "Bank": ["Bank", "Banque"],
    "Kontoinhaber": ["Account holder", "Titulaire du compte"],
    "Vermerk: «Gönnerclub» und dein Name.": ["Reference: “Supporters’ club” and your name.", "Communication : « Club des supporters » et votre nom."],
    "Werde Teil des Teams.": ["Join the team.", "Rejoignez l’équipe."],
    "Ich suche Partner, die den Weg in die Weltspitze mitgehen wollen. Dafür biete ich echte Sichtbarkeit und eine Geschichte, die Menschen berührt.": ["I’m looking for partners who want to join me on my way to the top of the world. In return, I offer real visibility and a story that moves people.", "Je cherche des partenaires prêts à m’accompagner jusqu’au sommet mondial. En retour, j’offre une vraie visibilité et une histoire qui touche les gens."],
    "12'000": ["12,000", "12 000"],
    "Follower auf Instagram, mit Wettkampf-Videos aus ganz Europa und der Welt.": ["followers on Instagram, with competition videos from all over Europe and the world.", "abonnés sur Instagram, avec des vidéos de compétition de toute l’Europe et du monde."],
    "Länder, in denen ich international gekämpft habe, von Georgien über Malaysia bis Mexiko.": ["countries where I have competed internationally, from Georgia to Malaysia and Mexico.", "pays où j’ai combattu à l’international, de la Géorgie à la Malaisie en passant par le Mexique."],
    "Sauberer Sport aus Überzeugung. Jede Nahrungsergänzung prüfe ich mit Antidoping Schweiz.": ["Clean sport out of conviction. I check every supplement with Antidoping Switzerland.", "Un sport propre par conviction. Je vérifie chaque complément alimentaire auprès d’Antidoping Suisse."],
    "Lass uns reden.": ["Let’s talk.", "Parlons-en."],
    "Für Sponsoring, Medien oder Trainingskooperationen. Am schnellsten per E-Mail.": ["For sponsorship, media or training partnerships. Email is the fastest way to reach me.", "Pour le sponsoring, les médias ou les partenariats d’entraînement. Le plus rapide : par e-mail."],
    "Kopieren": ["Copy", "Copier"],
    "WKF-Profil": ["WKF profile", "Profil WKF"],
    "Eric Timmer · Sisseln AG · Jahrgang 2003": ["Eric Timmer · Sisseln, Switzerland · born 2003", "Eric Timmer · Sisseln (AG), Suisse · né en 2003"],
    "Ranglistendaten: WKF-Athletenprofil (Stand Dezember 2026). Weitere Resultate: Swiss Karate Federation, Stiftung Schweizer Sporthilfe.": ["Ranking data: WKF athlete profile (as of December 2026). Other results: Swiss Karate Federation, Stiftung Schweizer Sporthilfe.", "Données de classement : profil d’athlète WKF (mise à jour : décembre 2026). Autres résultats : Swiss Karate Federation, Aide sportive suisse."],
    "Fotos: Kjetil Waber, foto-kjetil.ch.": ["Photos: Kjetil Waber, foto-kjetil.ch.", "Photos : Kjetil Waber, foto-kjetil.ch."],
    "Sisseln AG · Jahrgang 2003 · Kaufmann EFZ in Ausbildung": ["Sisseln AG · born 2003 · commercial apprentice", "Sisseln AG · né en 2003 · apprenti employé de commerce"],
    "Eric Timmer im Dress der Swiss Karate Federation": ["Eric Timmer in the Swiss Karate Federation team jacket", "Eric Timmer dans la veste de la Swiss Karate Federation"],
    "Foto: <a href=\"https://foto-kjetil.ch\" target=\"_blank\" rel=\"noopener\">Kjetil Waber</a>": ["Photo: <a href=\"https://foto-kjetil.ch\" target=\"_blank\" rel=\"noopener\">Kjetil Waber</a>", "Photo : <a href=\"https://foto-kjetil.ch\" target=\"_blank\" rel=\"noopener\">Kjetil Waber</a>"],
    "Impressum": ["Legal notice", "Mentions légales"],
    "Impressum.": ["Legal notice.", "Mentions légales."],
    "Verantwortlich für diese Webseite": ["Responsible for this website", "Responsable de ce site"],
    "Eric Timmer<br>4334 Sisseln, Schweiz": ["Eric Timmer<br>4334 Sisseln, Switzerland", "Eric Timmer<br>4334 Sisseln, Suisse"],
    "E-Mail: <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>": ["Email: <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>", "E-mail : <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>"],
    "Inhalt": ["Content", "Contenu"],
    "Diese Webseite stellt mich als Sportler vor: meine Resultate, mein Team und meine Partner. Ich erstelle die Inhalte mit Sorgfalt, übernehme aber keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität. Ranglistendaten stammen aus dem WKF-Athletenprofil.": ["This website presents me as an athlete: my results, my team and my partners. I create the content with care, but I do not guarantee that it is correct, complete or up to date. Ranking data comes from the WKF athlete profile.", "Ce site me présente en tant que sportif : mes résultats, mon équipe et mes partenaires. Je crée les contenus avec soin, mais je ne garantis ni leur exactitude, ni leur exhaustivité, ni leur actualité. Les données de classement proviennent du profil d’athlète WKF."],
    "Bilder und Marken": ["Images and trademarks", "Images et marques"],
    "Die Fotos stammen von Kjetil Waber (foto-kjetil.ch). Sie dürfen ohne Zustimmung nicht weiterverwendet werden. Logos und Namen der Partner gehören den jeweiligen Inhabern.": ["The photos are by Kjetil Waber (foto-kjetil.ch). They may not be reused without permission. Partner logos and names belong to their respective owners.", "Les photos sont de Kjetil Waber (foto-kjetil.ch). Elles ne peuvent pas être réutilisées sans autorisation. Les logos et noms des partenaires appartiennent à leurs propriétaires respectifs."],
    "Links auf andere Seiten": ["Links to other sites", "Liens vers d’autres sites"],
    "Für Inhalte externer Webseiten, auf die ich verlinke, sind allein deren Betreiber verantwortlich.": ["The operators of the external websites I link to are solely responsible for their content.", "Les exploitants des sites externes vers lesquels je renvoie sont seuls responsables de leur contenu."],
    "Datenschutz": ["Privacy policy", "Protection des données"],
    "Datenschutz.": ["Privacy policy.", "Protection des données."],
    "Kurz gesagt: Ich verwende keine Cookies und keine Werbung. Ich zähle Besuche anonym, ohne dich zu verfolgen. Personendaten bearbeite ich nur, wenn du mir schreibst oder dem Gönnerclub beitrittst. Stand: Oktober 2026.": ["In short: I use no cookies and no advertising. I count visits anonymously, without tracking you. I only process personal data when you write to me or join the supporters’ club. As of October 2026.", "En bref : je n’utilise ni cookies ni publicité. Je compte les visites de manière anonyme, sans vous suivre. Je ne traite des données personnelles que lorsque vous m’écrivez ou rejoignez le club des supporters. État : octobre 2026."],
    "Besucherstatistik": ["Visitor statistics", "Statistiques de visite"],
    "Um zu sehen, wie viele Leute meine Webseite besuchen, verwende ich GoatCounter (Arp Tech Solutions, Niederlande). Gezählt werden nur aufgerufene Seite, Herkunftsseite, Browser, Bildschirmgrösse und Land. GoatCounter setzt keine Cookies, speichert deine IP-Adresse nicht und erstellt kein Profil von dir. Einzelne Besucher kann ich nicht erkennen.": ["To see how many people visit my website, I use GoatCounter (Arp Tech Solutions, Netherlands). It only records the page viewed, the referring page, browser, screen size and country. GoatCounter sets no cookies, does not store your IP address and does not build a profile of you. I cannot identify individual visitors.", "Pour savoir combien de personnes visitent mon site, j’utilise GoatCounter (Arp Tech Solutions, Pays-Bas). Seuls la page consultée, la page de provenance, le navigateur, la taille d’écran et le pays sont enregistrés. GoatCounter ne dépose aucun cookie, n’enregistre pas votre adresse IP et ne crée aucun profil. Je ne peux pas identifier les visiteurs individuellement."],
    "Verantwortlicher": ["Data controller", "Responsable"],
    "Eric Timmer, 4334 Sisseln, Schweiz. E-Mail: <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>": ["Eric Timmer, 4334 Sisseln, Switzerland. Email: <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>", "Eric Timmer, 4334 Sisseln, Suisse. E-mail : <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>"],
    "Hosting": ["Hosting", "Hébergement"],
    "Die Webseite wird über GitHub Pages (GitHub Inc., USA) ausgeliefert. Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie deine IP-Adresse, damit die Seite angezeigt werden kann.": ["The website is delivered via GitHub Pages (GitHub Inc., USA). When you visit it, GitHub processes technically necessary data such as your IP address so that the page can be displayed.", "Le site est hébergé par GitHub Pages (GitHub Inc., États-Unis). Lors de votre visite, GitHub traite des données techniquement nécessaires, comme votre adresse IP, afin d’afficher la page."],
    "Schriftart": ["Font", "Police"],
    "Die Schriftarten liegen direkt auf dieser Webseite. Es werden dafür keine Daten an Google oder andere Anbieter übermittelt.": ["The fonts are hosted directly on this website. No data is sent to Google or any other provider for this.", "Les polices sont hébergées directement sur ce site. Aucune donnée n’est transmise à Google ni à un autre fournisseur pour cela."],
    "Kontaktfenster": ["Contact window", "Fenêtre de contact"],
    "Wenn du mir über das Kontaktfenster schreibst, übermittle ich Name, E-Mail-Adresse, Thema und Nachricht über den Dienst Web3Forms an mein E-Mail-Postfach. Ich verwende diese Angaben nur, um dir zu antworten.": ["When you write to me via the contact window, your name, email address, topic and message are sent through the service Web3Forms to my inbox. I only use this information to reply to you.", "Lorsque vous m’écrivez via la fenêtre de contact, votre nom, votre adresse e-mail, le sujet et votre message sont transmis par le service Web3Forms à ma boîte e-mail. J’utilise ces informations uniquement pour vous répondre."],
    "Wenn du dem Gönnerclub beitrittst, gibst du im Anmeldeformular Vorname, Nachname, E-Mail-Adresse, Postadresse und freiwillig deine Telefonnummer an. Diese Angaben übermittle ich über den Dienst Web3Forms an mein E-Mail-Postfach und verwende sie nur, um mich bei dir zu bedanken und dir die Gönner-Updates zu schicken. Die Zahlung erfolgt per TWINT oder Banküberweisung. Ich sehe dabei die Angaben, die dein Zahlungsdienst oder deine Bank mitliefert.": ["If you join the supporters’ club, you enter your first name, last name, email address, postal address and, optionally, your phone number in the sign-up form. I forward these details to my email inbox via the service Web3Forms and use them only to thank you and to send you the supporter updates. Payment is made by TWINT or bank transfer. I see the details that your payment provider or bank passes on.", "Si vous rejoignez le club des supporters, vous indiquez dans le formulaire d’inscription votre prénom, votre nom, votre adresse e-mail, votre adresse postale et, si vous le souhaitez, votre numéro de téléphone. Je transmets ces informations à ma boîte e-mail via le service Web3Forms et ne les utilise que pour vous remercier et vous envoyer les nouvelles destinées aux supporters. Le paiement se fait par TWINT ou par virement bancaire. Je vois alors les informations que votre prestataire de paiement ou votre banque transmet."],
    "Lokale Speicherung": ["Local storage", "Stockage local"],
    "Deine gewählte Sprache wird in deinem Browser gespeichert (Local Storage), damit sie beim nächsten Besuch erhalten bleibt. Das ist kein Cookie und wird nicht an mich übermittelt.": ["Your chosen language is stored in your browser (local storage) so that it is kept for your next visit. This is not a cookie and is not sent to me.", "La langue choisie est enregistrée dans votre navigateur (stockage local) afin d’être conservée lors de votre prochaine visite. Ce n’est pas un cookie et elle ne m’est pas transmise."],
    "Deine Rechte": ["Your rights", "Vos droits"],
    "Du kannst jederzeit Auskunft über deine Daten verlangen sowie deren Berichtigung oder Löschung. Schreib mir dazu an <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>.": ["You can request information about your data at any time, as well as its correction or deletion. Write to me at <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>.", "Vous pouvez à tout moment demander des informations sur vos données, ainsi que leur rectification ou leur suppression. Écrivez-moi à <a href=\"mailto:eric@timmer.org\">eric@timmer.org</a>."],
    "Dein Beitrag zählt.": ["Your contribution counts.", "Chaque contribution compte."],
    "Danke, dass du mich auf diesem Weg unterstützt.": ["Thank you for supporting me on this journey.", "Merci de me soutenir dans cette aventure."],
    "Du führst ein Unternehmen?": ["Do you run a company?", "Vous dirigez une entreprise ?"],
    "Dann schau dir an, wie du mich als Partner unterstützen kannst.": ["Then take a look at how you can support me as a partner.", "Alors découvrez comment me soutenir en tant que partenaire."],
    "Mitglied im Gönnerclub<br>Signierte Autogrammkarte<br>Nennung auf der Webseite (wenn gewünscht)": ["Member of the supporters’ club<br>Signed autograph card<br>Your name on the website (if you wish)", "Membre du club des supporters<br>Carte autographe dédicacée<br>Votre nom sur le site (si vous le souhaitez)"],
    "Mitglied im Gönnerclub<br>Signierte Autogrammkarte<br>Nennung auf der Webseite (wenn gewünscht)<br>Signiertes Trikot oder Gi-Patch": ["Member of the supporters’ club<br>Signed autograph card<br>Your name on the website (if you wish)<br>Signed jersey or gi patch", "Membre du club des supporters<br>Carte autographe dédicacée<br>Votre nom sur le site (si vous le souhaitez)<br>Maillot ou écusson de kimono dédicacé"],
    "Mitglied im Gönnerclub<br>Alles von Gold": ["Member of the supporters’ club<br>Everything in Gold", "Membre du club des supporters<br>Tout ce qu’offre le niveau Or"],
    "Platin": ["Platinum", "Platine"],
    "Mitglied im Gönnerclub": ["Member of the supporters’ club", "Membre du club des supporters"],
    "Signierte Autogrammkarte": ["Signed autograph card", "Carte autographe dédicacée"],
    "Nennung auf der Webseite (wenn gewünscht)": ["Your name on the website (if you wish)", "Votre nom sur le site (si vous le souhaitez)"],
    "Signiertes Trikot oder Gi-Patch": ["Signed jersey or gi patch", "Maillot ou écusson de kimono dédicacé"],
    "Alles von Gold": ["Everything in Gold", "Tout ce qu’offre le niveau Or"],
    "Danke an": ["Thanks to", "Merci à"],
    "Diese Menschen unterstützen mich.": ["These people support me.", "Ces personnes me soutiennent."],
    "WM Venedig 2024": ["Worlds Venice 2024", "Mondiaux Venise 2024"],
    "U21-Weltmeisterschaft, Jesolo/Venedig, Oktober 2024 · 5. Platz": ["U21 World Championships, Jesolo/Venice, October 2024 · 5th place", "Championnats du monde U21, Jesolo/Venise, octobre 2024 · 5<sup>e</sup> place"],
    "Eric jubelt nach einem Yuko, auf der Anzeigetafel zwei rote Flaggen": ["Eric celebrates a yuko, two red flags on the scoreboard", "Eric exulte après un yuko, deux drapeaux rouges au tableau"],
    "Eric schreit seinen Kampfgeist heraus, im Hintergrund das WKF-Logo und Venedig": ["Eric lets out a battle cry, the WKF logo and Venice behind him", "Eric pousse un cri de combat, le logo WKF et Venise en arrière-plan"],
    "Eric in Kampfstellung im Kumite, das Schweizer Wappen auf dem Gi": ["Eric in fighting stance in kumite, the Swiss crest on his gi", "Eric en garde en kumité, l’écusson suisse sur le kimono"],
    "Eric hebt nach dem Kampf die Faust": ["Eric raises his fist after the bout", "Eric lève le poing après le combat"],
    "Eric kniet auf der Matte und streckt beide Hände zum Himmel": ["Eric kneels on the mat, both hands raised to the sky", "Eric à genoux sur le tatami, les deux mains levées vers le ciel"],
    "Eric wird nach dem Kampf umarmt": ["Eric being hugged after the bout", "Eric reçoit une accolade après le combat"],
    "Porträt von Eric im Schweizer Gi": ["Portrait of Eric in the Swiss gi", "Portrait d’Eric en kimono de l’équipe suisse"],
    "Eric dehnt sich beim Aufwärmen, hinter ihm das Team": ["Eric stretching during the warm-up, the team behind him", "Eric s’étire à l’échauffement, l’équipe derrière lui"],
    "Sponsoring-Angebot": ["Sponsorship offer", "Offre de sponsoring"],
    "Dein Logo reist mit mir.": ["Your logo travels with me.", "Votre logo voyage avec moi."],
    "Für Unternehmen: Dein Logo kommt auf drei Ausrüstungsstücke, die ich an jedes Turnier mitnehme, auf der Matte und unterwegs.": ["For companies: your logo goes on three pieces of equipment I take to every tournament, on the mat and on the road.", "Pour les entreprises : votre logo figure sur trois équipements que j’emporte à chaque tournoi, sur le tatami et en déplacement."],
    "Eric im Gi, am Ärmel das Logo von Physio Henrich": ["Eric in his gi, the Physio Henrich logo on the sleeve", "Eric en kimono, le logo de Physio Henrich sur la manche"],
    "Beispiel: Ärmel-Logo von Physio Henrich": ["Example: Physio Henrich logo on the sleeve", "Exemple : logo de Physio Henrich sur la manche"],
    "Auf dem Gi": ["On the gi", "Sur le kimono"],
    "Dein Logo auf meinem Wettkampf-Gi. Zu sehen bei jedem Kampf, auf jedem Foto und in jedem Video.": ["Your logo on my competition gi. Visible in every bout, every photo and every video.", "Votre logo sur mon kimono de compétition. Visible à chaque combat, sur chaque photo et dans chaque vidéo."],
    "Skizze einer Sporttasche mit Platz für dein Logo": ["Sketch of a sports bag with room for your logo", "Croquis d’un sac de sport avec de la place pour votre logo"],
    "Dein Logo": ["Your logo", "Votre logo"],
    "Auf der Nationalkader-Tasche": ["On the national team bag", "Sur le sac de l’équipe nationale"],
    "Dein Logo auf meiner Tasche des Schweizer Nationalkaders. Sie ist an jedem Flughafen, in jeder Halle und auf jeder Reise dabei.": ["Your logo on my Swiss national team bag. It comes with me to every airport, every venue and on every trip.", "Votre logo sur mon sac de l’équipe nationale suisse. Il m’accompagne dans chaque aéroport, chaque salle et chaque voyage."],
    "Skizze eines Rucksacks mit Platz für dein Logo": ["Sketch of a backpack with room for your logo", "Croquis d’un sac à dos avec de la place pour votre logo"],
    "Auf dem Rucksack": ["On the backpack", "Sur le sac à dos"],
    "Dein Logo auf meinem Rucksack. Im Training, im Alltag und unterwegs.": ["Your logo on my backpack. In training, in everyday life and on the road.", "Votre logo sur mon sac à dos. À l’entraînement, au quotidien et en déplacement."],
    "Die Details und Konditionen besprechen wir persönlich.": ["We’ll discuss the details and terms in person.", "Nous discuterons des détails et des conditions en personne."],
    "Anfrage senden": ["Send an enquiry", "Envoyer une demande"],
    "Quali Paris 2025": ["Paris Qualifier 2025", "Qualif. Paris 2025"],
    "WM-Qualifikationsturnier, Paris, Oktober 2025 · knapp verpasst": ["World Championships qualifier, Paris, October 2025 · just missed out", "Tournoi de qualification mondiale, Paris, octobre 2025 · manqué de peu"],
    "Fotos:": ["Photos:", "Photos :"],
    "u. a.": ["and others", "et autres"],
    "Eric schreit seinen Kampfgeist heraus, hinter ihm der Schriftzug «Karaté»": ["Eric lets out a battle cry, the word “Karaté” behind him", "Eric pousse un cri de combat, le mot « Karaté » derrière lui"],
    "Eric schreit voller Energie auf der Matte, mit roten Handschuhen": ["Eric shouting with energy on the mat, wearing red gloves", "Eric crie avec énergie sur le tatami, gants rouges aux mains"],
    "Eric im Angriff mit einem Fauststoss gegen seinen Gegner": ["Eric attacking his opponent with a punch", "Eric attaque son adversaire d’un coup de poing"],
    "Schlagabtausch mit einem Gegner aus Rumänien": ["Trading blows with a Romanian opponent", "Échange de coups avec un adversaire roumain"],
    "Eric steht konzentriert auf der Matte, hinter ihm die Anzeige «1 Point»": ["Eric standing focused on the mat, the “1 Point” display behind him", "Eric debout, concentré, sur le tatami, l’affichage « 1 Point » derrière lui"],
    "Eric von hinten, auf dem Rücken die WM-Rückennummer «SUI»": ["Eric from behind, the World Championships “SUI” bib on his back", "Eric de dos, le dossard « SUI » des championnats du monde dans le dos"],
    "Eric hält den Handschuh an die Brust, Schwarz-Weiss-Aufnahme": ["Eric holding his glove to his chest, black-and-white shot", "Eric tient son gant contre sa poitrine, photo en noir et blanc"],
    "Eric geht mit gesenktem Blick über die Matte, Schwarz-Weiss-Aufnahme": ["Eric walking across the mat with lowered eyes, black-and-white shot", "Eric traverse le tatami, le regard baissé, photo en noir et blanc"],
    "Eric blickt vor dem Kampf nach oben, Schwarz-Weiss-Aufnahme": ["Eric looking up before the bout, black-and-white shot", "Eric lève les yeux avant le combat, photo en noir et blanc"],
    "Eric und sein Coach sitzen nebeneinander, Eric mit geschlossenen Augen und Kopfhörern": ["Eric and his coach sitting side by side, Eric with closed eyes and earbuds", "Eric et son coach assis côte à côte, Eric les yeux fermés, écouteurs dans les oreilles"],
    "Der Coach nimmt Eric nach dem Kampf in den Arm": ["The coach puts his arms around Eric after the bout", "Le coach prend Eric dans ses bras après le combat"],
    "Eric und sein Coach zeigen auf die Kamera, der Coach zwinkert": ["Eric and his coach point at the camera, the coach winks", "Eric et son coach pointent vers l’objectif, le coach fait un clin d’œil"],
    "Eric hält den Handschuh in die Kamera, sein Coach zeigt mit dem Finger auf den Betrachter": ["Eric holds his glove up to the camera, his coach points a finger at the viewer", "Eric tend son gant vers l’objectif, son coach pointe le doigt vers le spectateur"],
    "Eric und sein Coach zeigen vor der WM-Wand auf das Schweizer Dress": ["Eric and his coach pointing at the Swiss team jacket in front of the World Championships wall", "Eric et son coach montrent la veste suisse devant le mur des championnats du monde"],
    "Eric und sein Coach posieren mit geballten Fäusten vor der WM-Wand": ["Eric and his coach posing with clenched fists in front of the World Championships wall", "Eric et son coach posent poings serrés devant le mur des championnats du monde"],
    "Eric mit einem Teamkollegen vor dem Plakat des Qualifikationsturniers Paris 2025": ["Eric with a teammate in front of the Paris 2025 qualification tournament poster", "Eric avec un coéquipier devant l’affiche du tournoi de qualification Paris 2025"],
    "Eric mit einem Teamkollegen in der Aufwärmhalle, beide mit geballten Fäusten": ["Eric with a teammate in the warm-up hall, both with clenched fists", "Eric avec un coéquipier dans la salle d’échauffement, tous deux poings serrés"],
    "Eric übt in der Aufwärmhalle einen Fusstritt mit einem Trainingspartner": ["Eric practising a kick with a training partner in the warm-up hall", "Eric s’entraîne à un coup de pied avec un partenaire dans la salle d’échauffement"],
    "Eric trainiert in der Aufwärmhalle mit seinem Coach": ["Eric training with his coach in the warm-up hall", "Eric s’entraîne avec son coach dans la salle d’échauffement"],
    "Eric hebt in der Aufwärmhalle den Arm, auf dem Trikot sein Name und die Nummer 6": ["Eric raising his arm in the warm-up hall, his name and the number 6 on his jersey", "Eric lève le bras dans la salle d’échauffement, son nom et le numéro 6 sur le maillot"],
    "Wappen der Gemeinde Sisseln": ["Coat of arms of the municipality of Sisseln", "Armoiries de la commune de Sisseln"],
    "Gemeinde": ["Municipality", "Commune"],
    "Für Unternehmen: Dein Logo kommt auf Ausrüstung, die ich an jedes Turnier mitnehme, auf der Matte und unterwegs.": ["For companies: your logo goes on equipment I take to every tournament, on the mat and on the road.", "Pour les entreprises : votre logo figure sur l’équipement que j’emporte à chaque tournoi, sur le tatami et en déplacement."],
    "<b>Ab CHF 1000</b> kommt dein Logo auf mein Gi, meinen Rucksack oder meine Nationalkader-Tasche. Die Details besprechen wir persönlich.": ["<b>From CHF 1000</b>, your logo goes on my gi, my backpack or my national team bag. We’ll discuss the details in person.", "<b>Dès CHF 1000</b>, votre logo figure sur mon kimono, mon sac à dos ou mon sac de l’équipe nationale. Nous discuterons des détails en personne."],
    "Diese Partner stehen hinter mir.": ["These partners are behind me.", "Ces partenaires me soutiennent."],
    "Und danke an alle, die mich privat unterstützen.": ["And thank you to everyone who supports me personally.", "Et merci à tous ceux qui me soutiennent à titre personnel."],
    "Gemeinde Sisseln": ["Municipality of Sisseln", "Commune de Sisseln"],
    "Kalender": ["Calendar", "Calendrier"],
    "Turnierkalender": ["Tournament calendar", "Calendrier des tournois"],
    "Weltkarte der Turniere": ["World map of tournaments", "Carte du monde des tournois"],
    "Die nächsten Turniere.": ["The next tournaments.", "Les prochains tournois."],
    "Ganzer Kalender": ["Full calendar", "Calendrier complet"],
    "Hier kämpfe ich: Series A, Swiss Karate League und Schweizermeisterschaft.": ["Where I compete: Series A, Swiss Karate League and the Swiss Championships.", "Là où je combats : Series A, Swiss Karate League et championnats de Suisse."],
    "Alle": ["All", "Tous"],
    "Europameisterschaft": ["European Championships", "Championnats d’Europe"],
    "Weltmeisterschaft": ["World Championships", "Championnats du monde"],
    "WM-Quali": ["Worlds qualifier", "Qualif. mondiale"],
    "Swiss League": ["Swiss League", "Swiss League"],
    "Weitere Turniere": ["Other tournaments", "Autres tournois"],
    "Schweizermeisterschaft": ["Swiss Championships", "Championnats de Suisse"],
    "Quelle: <a href=\"https://www.wkf.net/calendar\" target=\"_blank\" rel=\"noopener\">WKF-Kalender</a>, wird täglich abgeglichen. Änderungen vorbehalten.": ["Source: <a href=\"https://www.wkf.net/calendar\" target=\"_blank\" rel=\"noopener\">WKF calendar</a>, updated daily. Subject to change.", "Source : <a href=\"https://www.wkf.net/calendar\" target=\"_blank\" rel=\"noopener\">calendrier WKF</a>, mis à jour chaque jour. Sous réserve de modifications."],
    "Quelle: <a href=\"https://www.wkf.net/calendar\" target=\"_blank\" rel=\"noopener\">WKF-Kalender</a> (täglich abgeglichen) und <a href=\"https://www.karate.ch/service/agenda/\" target=\"_blank\" rel=\"noopener\">SKF-Agenda</a>. Änderungen vorbehalten.": ["Source: <a href=\"https://www.wkf.net/calendar\" target=\"_blank\" rel=\"noopener\">WKF calendar</a> (updated daily) and <a href=\"https://www.karate.ch/service/agenda/\" target=\"_blank\" rel=\"noopener\">SKF agenda</a>. Subject to change.", "Source : <a href=\"https://www.wkf.net/calendar\" target=\"_blank\" rel=\"noopener\">calendrier WKF</a> (mis à jour chaque jour) et <a href=\"https://www.karate.ch/service/agenda/\" target=\"_blank\" rel=\"noopener\">agenda SKF</a>. Sous réserve de modifications."],
    "Turnierart": ["Tournament type", "Type de tournoi"],
    "Persönliche Dankesnachricht per WhatsApp oder E-Mail": ["Personal thank-you message via WhatsApp or email", "Message de remerciement personnel par WhatsApp ou e-mail"],
    "Einladung zu einem Training mit mir": ["Invitation to a training session with me", "Invitation à un entraînement avec moi"],
    "Einladung zu einem privaten Essen mit mir": ["Invitation to a private dinner with me", "Invitation à un dîner privé avec moi"],
    "1–2 Updates pro Jahr mit Resultaten und Foto": ["1–2 updates a year with results and a photo", "1 à 2 nouvelles par an avec résultats et photo"],
    "Wofür das Geld": ["What the money is for", "À quoi sert l’argent"],
    "Das passiert mit deinem Beitrag.": ["Here’s what your contribution pays for.", "Voici ce que permet votre contribution."],
    "Als Spitzensportler in der KV-Lehre trage ich viele Kosten selbst: Startgebühren, Reisen, Hotels und Ausrüstung. Dein Beitrag fliesst direkt dorthin. Ein paar Beispiele:": ["As a top athlete who is also doing a commercial apprenticeship, I pay many of the costs myself: entry fees, travel, hotels and equipment. Your contribution goes directly towards them. A few examples:", "Sportif de haut niveau et apprenti employé de commerce, je paie moi-même une grande partie des frais : inscriptions, voyages, hôtels et équipement. Votre contribution y est directement consacrée. Quelques exemples :"],
    "Ein Teil der Anmeldung und der Reise zu einem Turnier.": ["Part of the entry fee and travel for a tournament.", "Une partie de l’inscription et du voyage pour un tournoi."],
    "Die Startgebühr für ein internationales Turnier.": ["The entry fee for an international tournament.", "Les frais d’inscription pour un tournoi international."],
    "Ein Flug zu einem Turnier in Europa.": ["A flight to a tournament in Europe.", "Un vol pour un tournoi en Europe."],
    "Hotel und Reise für ein ganzes Turnierwochenende.": ["Hotel and travel for a whole tournament weekend.", "Hôtel et voyage pour tout un week-end de tournoi."],
    "Ein ganzes Turnier: Startgebühr, Reise und Hotel.": ["A whole tournament: entry fee, travel and hotel.", "Un tournoi complet : inscription, voyage et hôtel."],
    "Richtwerte. Die tatsächlichen Kosten hängen vom Turnier und vom Reiseziel ab.": ["Approximate figures. Actual costs depend on the tournament and the destination.", "Valeurs indicatives. Les coûts réels dépendent du tournoi et de la destination."],
    "WM Budapest 2023": ["Worlds Budapest 2023", "Mondiaux Budapest 2023"],
    "26. Senioren-Weltmeisterschaft, Budapest, Oktober 2023 · Elite-Debüt": ["26th Senior World Championships, Budapest, October 2023 · senior debut", "26<sup>e</sup> Championnats du monde seniors, Budapest, octobre 2023 · débuts chez les seniors"],
    "Swiss Karate Federation, Archiv Eric Timmer": ["Swiss Karate Federation, Eric Timmer’s archive", "Swiss Karate Federation, archives d’Eric Timmer"],
    "Eric im Schweizer Gi steht dem Gegner aus Slowenien gegenüber, im Hintergrund das WKF-Banner": ["Eric in the Swiss gi facing his Slovenian opponent, the WKF banner behind them", "Eric en kimono suisse face à son adversaire slovène, la bannière WKF en arrière-plan"],
    "Eric geht in den Angriff über, sein Gegner hebt das Bein, der Kampfrichter im Hintergrund": ["Eric moves in to attack as his opponent lifts a leg, the referee behind them", "Eric passe à l’attaque pendant que son adversaire lève la jambe, l’arbitre en arrière-plan"],
    "Eric läuft konzentriert beim Einmarsch der Athleten durch die Halle": ["Eric walking through the arena, focused, during the athletes’ entrance", "Eric traverse la salle, concentré, lors de l’entrée des athlètes"],
    "Eric wartet auf der Matte, vor ihm sein Gegner, in der riesigen Halle von Budapest": ["Eric waiting on the mat, his opponent seen from behind in the huge Budapest arena", "Eric attend sur le tatami, son adversaire de dos dans l’immense salle de Budapest"],
    "Eric sitzt konzentriert neben dem Coach in der roten Schweizer Jacke": ["Eric sitting focused next to his coach in the red Swiss jacket", "Eric assis, concentré, à côté de son coach en veste suisse rouge"],
    "Eric setzt einen hohen Fusstritt gegen seinen Gegner an": ["Eric launches a high kick at his opponent", "Eric place un coup de pied haut sur son adversaire"],
    "Eric und ein Teamkollege vor der Wand der 26. Senioren-Weltmeisterschaft in Budapest": ["Eric and a teammate in front of the wall of the 26th Senior World Championships in Budapest", "Eric et un coéquipier devant le mur des 26<sup>e</sup> Championnats du monde seniors à Budapest"],
    "U21-EM Zypern 2023": ["U21 Europeans Cyprus 2023", "Europe U21 Chypre 2023"],
    "U21-Europameisterschaft, Zypern, 2023": ["U21 European Championships, Cyprus, 2023", "Championnats d’Europe U21, Chypre, 2023"],
    "Swiss Karate Federation": ["Swiss Karate Federation", "Swiss Karate Federation"],
    "Eric steht konzentriert mit EKF-Akkreditierung am Hals, im Hintergrund die Banner des Turniers in Zypern": ["Eric standing focused with his EKF accreditation around his neck, tournament banners from Cyprus behind him", "Eric debout, concentré, l’accréditation EKF autour du cou, les bannières du tournoi à Chypre en arrière-plan"],
    "Eric in Kampfstellung gegenüber seinem Gegner aus Polen": ["Eric in fighting stance facing his Polish opponent", "Eric en garde face à son adversaire polonais"],
    "Eric schreit seinen Kampfgeist heraus, sein Gegner liegt am Boden": ["Eric lets out a battle cry as his opponent lies on the floor", "Eric pousse un cri de combat, son adversaire au sol"],
    "Eric geht konzentriert auf die Matte, im Hintergrund weitere Athleten": ["Eric walking onto the mat, focused, other athletes behind him", "Eric entre concentré sur le tatami, d’autres athlètes en arrière-plan"],
    "Eric setzt einen Fusstritt gegen seinen Gegner an": ["Eric launches a kick at his opponent", "Eric place un coup de pied sur son adversaire"],
    "U21-EM Tbilisi 2024": ["U21 Europeans Tbilisi 2024", "Europe U21 Tbilissi 2024"],
    "U21-Europameisterschaft, Tbilisi, Februar 2024 · Kumite −60 kg": ["U21 European Championships, Tbilisi, February 2024 · Kumite −60 kg", "Championnats d’Europe U21, Tbilissi, février 2024 · Kumité −60 kg"],
    "Eric steht konzentriert mit roten Handschuhen auf der Matte, die Zunge zwischen den Lippen": ["Eric standing focused on the mat in red gloves, tongue between his lips", "Eric debout, concentré, avec des gants rouges sur le tatami, la langue entre les lèvres"],
    "Eric dreht sich mit offenem Mund um und schreit, hinter ihm die Anzeigetafel mit Schweiz gegen Norwegen": ["Eric turning around shouting, the scoreboard behind him showing Switzerland against Norway", "Eric se retourne en criant, derrière lui le tableau d’affichage Suisse contre Norvège"],
    "Eric setzt im tiefen Ausfallschritt einen Fauststoss gegen seinen Gegner": ["Eric lands a punch from a deep lunge against his opponent", "Eric place un coup de poing en fente basse sur son adversaire"],
    "Eric im Nahkampf mit seinem norwegischen Gegner vor der Bande von Gross Energy Group": ["Eric in close combat with his Norwegian opponent in front of the Gross Energy Group boards", "Eric au corps à corps avec son adversaire norvégien devant les panneaux Gross Energy Group"],
    "Eric in tiefer Position im Kumite, auf der Anzeige 1:16 Minuten": ["Eric in a low stance in kumite, the clock showing 1:16", "Eric en position basse en kumité, le chrono affiche 1:16"],
    "Eric holt mit einem hohen Fusstritt gegen seinen Gegner aus": ["Eric swings a high kick at his opponent", "Eric déclenche un coup de pied haut contre son adversaire"],
    "Eric sitzt mit Mundschutz neben seinem Coach in der roten Schweizer Jacke": ["Eric sitting with his mouthguard in next to his coach in the red Swiss jacket", "Eric assis avec son protège-dents à côté de son coach en veste suisse rouge"],
    "Eric blickt konzentriert zur Seite, im Hintergrund das Banner der Meisterschaft in Tbilisi": ["Eric looking to the side, focused, the championship banner from Tbilisi behind him", "Eric regarde sur le côté, concentré, la bannière du championnat de Tbilissi en arrière-plan"],
    "Eric dreht sich im Fusstritt zur Seite, im Hintergrund das WKF-Europa-Logo": ["Eric turning sideways into a kick, the European WKF logo in the background", "Eric pivote dans un coup de pied, le logo WKF Europe en arrière-plan"],
    "Eric mit angehobenem Knie im Angriff, im Hintergrund die Schweizer Fahne auf der Tribüne": ["Eric attacking with his knee raised, a Swiss flag in the stands behind him", "Eric à l’attaque, le genou levé, un drapeau suisse dans les tribunes derrière lui"],
    "Fahr mit der Maus auf ein Jahr oder tippe darauf. Die Zeit läuft von rechts nach links zurück.": ["Hover over a year or tap it. Time runs back from right to left.", "Passez la souris sur une année ou touchez-la. Le temps remonte de droite à gauche."],
    "Älter": ["Earlier", "Plus ancien"],
    "Neuer": ["Later", "Plus récent"],
    "Jahr wählen": ["Choose a year", "Choisir une année"],
    "Basel Open Masters 2022": ["Basel Open Masters 2022", "Basel Open Masters 2022"],
    "Basel Open Masters 2026": ["Basel Open Masters 2026", "Basel Open Masters 2026"],
    "Basel Open Masters, 2022": ["Basel Open Masters, 2022", "Basel Open Masters, 2022"],
    "Eric im hohen Fusstritt, sein Gegner mit blauem Gürtel weicht aus": ["Eric throwing a high kick as his blue-belt opponent dodges", "Eric lance un coup de pied haut, son adversaire en ceinture bleue esquive"],
    "Fusstritt zum Kopf, im Hintergrund die Länderflaggen in der Halle": ["A kick to the head, national flags in the hall behind", "Un coup de pied à la tête, les drapeaux nationaux de la salle en arrière-plan"],
    "Eric liegt nach einem Wurf am Boden, sein Gegner beugt sich über ihn": ["Eric on the floor after a throw, his opponent leaning over him", "Eric au sol après une projection, son adversaire penché sur lui"],
    "Eric setzt im Ausfallschritt einen Fauststoss gegen seinen Gegner": ["Eric lands a punch from a lunge against his opponent", "Eric place un coup de poing en fente sur son adversaire"],
    "Schlagabtausch: Eric weicht dem Angriff seines Gegners nach hinten aus": ["An exchange: Eric leans back out of his opponent’s attack", "Échange : Eric se penche en arrière pour esquiver l’attaque de son adversaire"],
    "Eric im Fusstritt, sein Gegner kontert mit hohem Bein": ["Eric kicking while his opponent counters with a high leg", "Eric dans un coup de pied, son adversaire contre avec une jambe haute"],
    "Eric schreit nach dem Punkt, hinter ihm die Halle mit den Länderflaggen": ["Eric shouting after scoring, the hall with its national flags behind him", "Eric crie après le point, la salle et ses drapeaux nationaux derrière lui"],
    "EM Zadar 2024": ["Europeans Zadar 2024", "Europe Zadar 2024"],
    "59. Europameisterschaft, Zadar, Kroatien, 2024 · 9. Platz": ["59th European Championships, Zadar, Croatia, 2024 · 9th place", "59<sup>e</sup> Championnats d’Europe, Zadar, Croatie, 2024 · 9<sup>e</sup> place"],
    "Eric blickt konzentriert nach unten, hinter ihm die blaue Sponsorenwand": ["Eric looking down, focused, the blue sponsor wall behind him", "Eric regarde vers le bas, concentré, le mur bleu des sponsors derrière lui"],
    "Eric schreit nach dem Punkt, die roten Handschuhe vor dem Körper": ["Eric shouting after a point, red gloves in front of his body", "Eric crie après le point, les gants rouges devant le corps"],
    "Eric trifft seinen türkischen Gegner mit einem Fauststoss, im Hintergrund das Banner der 59. Europameisterschaft": ["Eric lands a punch on his Turkish opponent, the banner of the 59th European Championships behind them", "Eric touche son adversaire turc d’un coup de poing, la bannière des 59<sup>e</sup> Championnats d’Europe en arrière-plan"],
    "Eric und sein Coach von hinten, beide blicken in die Halle von Zadar": ["Eric and his coach from behind, both looking out over the arena in Zadar", "Eric et son coach de dos, regardant tous deux la salle de Zadar"],
    "Das Schweizer Team vor der Halle in Zadar": ["The Swiss team in front of the arena in Zadar", "L’équipe suisse devant la salle de Zadar"],
    "Eric in Kampfstellung gegenüber seinem Gegner, hinter ihnen das Banner der Senioren-Europameisterschaft": ["Eric in fighting stance facing his opponent, the senior European Championships banner behind them", "Eric en garde face à son adversaire, la bannière des Championnats d’Europe seniors derrière eux"],
    "Eric hält das SUI-Schild der 59. Europameisterschaft Zadar 2024": ["Eric holding the SUI sign of the 59th European Championships Zadar 2024", "Eric tient le panneau SUI des 59<sup>e</sup> Championnats d’Europe Zadar 2024"],
    "EM Yerevan 2025": ["Europeans Yerevan 2025", "Europe Erevan 2025"],
    "60. Europameisterschaft, Yerevan, Armenien, Mai 2025": ["60th European Championships, Yerevan, Armenia, May 2025", "60<sup>e</sup> Championnats d’Europe, Erevan, Arménie, mai 2025"],
    "Eric im Kampfanzug mit rotem Gürtel und Schweizer Wappen, ruhig vor dem Kampf": ["Eric in his competition gi with the red belt and Swiss crest, calm before the fight", "Eric en kimono de compétition avec la ceinture rouge et l’écusson suisse, calme avant le combat"],
    "Eric grüsst vor seinem Kampf, auf der Anzeigetafel steht Frankreich": ["Eric bows before his fight, France on the scoreboard", "Eric salue avant son combat, la France s’affiche au tableau"],
    "Eric im Kampf an der EM in Yerevan, im Hintergrund die Ränge der Halle": ["Eric in a bout at the Europeans in Yerevan, the stands of the arena behind him", "Eric en plein combat aux Championnats d’Europe à Erevan, les gradins de la salle en arrière-plan"],
    "Eric, eine Teamkollegin und ein Teamkollege hinter dem Schweiz-Schild der 60. Europameisterschaft": ["Eric with a female and a male teammate behind the Switzerland sign of the 60th European Championships", "Eric avec une coéquipière et un coéquipier derrière le panneau Suisse des 60<sup>e</sup> Championnats d’Europe"],
    "Eric und ein Teamkollege vor dem Banner der Europameisterschaft Yerevan 2025": ["Eric and a teammate in front of the banner of the European Championships Yerevan 2025", "Eric et un coéquipier devant la bannière des Championnats d’Europe Erevan 2025"],
    "Eric und ein Teamkollege in den roten Jacken der Swiss Karate Federation vor dem Netz der Halle": ["Eric and a teammate in the red Swiss Karate Federation jackets in front of the arena net", "Eric et un coéquipier dans les vestes rouges de la Swiss Karate Federation devant le filet de la salle"],
    "Das Schweizer Team im Fotorahmen der Europameisterschaft Yerevan 2025": ["The Swiss team in the photo frame of the European Championships Yerevan 2025", "L’équipe suisse dans le cadre photo des Championnats d’Europe Erevan 2025"],
    "Das Schweizer Team posiert mit dem Maskottchen der Europameisterschaft": ["The Swiss team posing with the mascot of the European Championships", "L’équipe suisse pose avec la mascotte des Championnats d’Europe"],
    "Selfie von Eric mit dem Maskottchen im Hotel": ["Eric taking a selfie with the mascot in the hotel", "Selfie d’Eric avec la mascotte à l’hôtel"],
    "Das Maskottchen im Karate-Anzug mit schwarzem Gürtel streckt beide Daumen hoch": ["The mascot in a karate gi with a black belt gives two thumbs up", "La mascotte en kimono de karaté avec ceinture noire lève les deux pouces"],
    "Selfie von Eric mit zwei Teamkollegen in der Halle, aufgenommen am 6. Mai 2025": ["Selfie of Eric with two teammates in the arena, taken on 6 May 2025", "Selfie d’Eric avec deux coéquipiers dans la salle, pris le 6 mai 2025"],
    "Eric läuft sich lächelnd in der Trainingshalle ein": ["Eric smiling as he warms up in the training hall", "Eric s’échauffe en souriant dans la salle d’entraînement"],
    "Eric übt im Training mit seinem Coach einen Fauststoss": ["Eric practising a punch with his coach in training", "Eric travaille un coup de poing avec son coach à l’entraînement"],
    "Eric hört im Training aufmerksam auf die Anweisungen seines Coachs": ["Eric listening closely to his coach’s instructions in training", "Eric écoute attentivement les consignes de son coach à l’entraînement"],
    "Eric im Training gegen eine Teamkollegin, die einen hohen Tritt ausführt": ["Eric in training against a teammate throwing a high kick", "Eric à l’entraînement face à une coéquipière qui place un coup de pied haut"],
    "Eric zeigt im Training einen hohen Tritt gegen einen Teamkollegen": ["Eric throwing a high kick against a teammate in training", "Eric place un coup de pied haut contre un coéquipier à l’entraînement"],
    "Eric und zwei Teamkolleginnen sitzen nach dem Training auf der Matte und lachen": ["Eric and two female teammates sitting on the mat laughing after training", "Eric et deux coéquipières assis sur le tapis en riant après l’entraînement"],
    "Eric umarmt im Training einen Sparringspartner": ["Eric hugging a sparring partner in training", "Eric serre un partenaire d’entraînement dans ses bras"],
    "Eric liegt mit geschlossenen Augen auf der blauen Matte": ["Eric lying on the blue mat with his eyes closed", "Eric allongé sur le tapis bleu, les yeux fermés"],
    "Eric springt mit erhobenem Knie gegen seinen brasilianischen Gegner": ["Eric jumping with his knee raised against his Brazilian opponent", "Eric saute, genou levé, face à son adversaire brésilien"],
    "Eric trifft seinen brasilianischen Gegner mit einem Fauststoss am Kopf": ["Eric lands a punch to the head of his Brazilian opponent", "Eric touche son adversaire brésilien à la tête d’un coup de poing"],
    "Eric und sein brasilianischer Gegner begrüssen sich zu Beginn des Kampfes": ["Eric and his Brazilian opponent greeting each other at the start of the bout", "Eric et son adversaire brésilien se saluent au début du combat"],
    "Eric weicht mit einer Drehung aus, sein Gegner schreit auf": ["Eric spins away as his opponent shouts", "Eric esquive en pivotant, son adversaire crie"],
    "Eric trifft im Ausfallschritt mit der Faust, im Hintergrund der Kampfrichtertisch": ["Eric lunging with a punch, the judges’ table in the background", "Eric frappe du poing en fente, la table des juges en arrière-plan"],
    "Eric schreit nach dem Punkt, die blauen Handschuhe vor dem Körper": ["Eric shouting after scoring, blue gloves in front of his body", "Eric crie après le point, les gants bleus devant le corps"],
    "Eric trifft seinen französischen Gegner im Halbfinal mit einem hohen Tritt": ["Eric hits his French opponent with a high kick in the semi-final", "Eric touche son adversaire français d’un coup de pied haut en demi-finale"],
    "Eric blickt nach oben, die Hand auf dem Schweizer Wappen": ["Eric looks up, hand on the Swiss crest", "Eric lève les yeux, la main sur l’écusson suisse"],
    "Eric im Kampf um Bronze gegen seinen österreichischen Gegner": ["Eric in the bronze-medal bout against his Austrian opponent", "Eric dans le combat pour le bronze face à son adversaire autrichien"],
    "Eric blickt mit den Handschuhen in den Händen zur Anzeigetafel": ["Eric looks up at the scoreboard, gloves in hand", "Eric regarde le tableau d’affichage, les gants en main"],
    "Eric lächelt seinem Coach zu": ["Eric smiling at his coach", "Eric sourit à son coach"],
    "Eric verfolgt konzentriert einen Kampf vom Rand der Matte aus": ["Eric watching a bout intently from the edge of the mat", "Eric suit un combat avec concentration depuis le bord du tatami"],
    "Basel Open Masters 2025": ["Basel Open Masters 2025", "Basel Open Masters 2025"],
    "Basel Open Masters, 2025 · Kumite −60 kg": ["Basel Open Masters, 2025 · Kumite −60 kg", "Basel Open Masters, 2025 · Kumité −60 kg"],
    "Eric in Kata-Grundstellung mit braunem Gürtel, dahinter ein weiterer Teilnehmer": ["Eric in the kata ready stance with a brown belt, another competitor behind him", "Eric en position de départ de kata, ceinture marron, un autre participant derrière lui"],
    "Das Schweizer Team mit Medaillen und Urkunden nach dem World Cup in Dublin": ["The Swiss team with medals and certificates after the World Cup in Dublin", "L’équipe suisse avec médailles et diplômes après la World Cup à Dublin"],
    "Das Schweizer Team in der Halle in Dublin, vorne die Jüngeren kniend, hinten die Älteren stehend": ["The Swiss team in the hall in Dublin, the younger members kneeling in front, the older ones standing behind", "L’équipe suisse dans la salle à Dublin, les plus jeunes à genoux devant, les plus âgés debout derrière"],
    "Das Schweizer Team vor den WSKF-Bannern, in der Mitte sitzt ein Betreuer im grünen Anzug": ["The Swiss team in front of the WSKF banners, a coach in a green gi sitting in the middle", "L’équipe suisse devant les bannières WSKF, un entraîneur en kimono vert assis au centre"],
    "Ein Betreuer richtet Eric vor dem Start die Teamjacke": ["A team official adjusts Eric’s team jacket before the start", "Un encadrant ajuste la veste d’équipe d’Eric avant le départ"],
    "WSKF World Cup 2018": ["WSKF World Cup 2018", "WSKF World Cup 2018"],
    "WSKF World Cup, Dublin, Irland, Oktober 2018 · dreifacher Sieger": ["WSKF World Cup, Dublin, Ireland, October 2018 · three-time winner", "WSKF World Cup, Dublin, Irlande, octobre 2018 · triple vainqueur de la World Cup"],
    "Dreifacher Weltcup-Sieger am WSKF World Cup in Dublin": ["Three-time World Cup winner at the WSKF World Cup in Dublin", "Triple vainqueur de la WSKF World Cup à Dublin"],
    "Eric in der roten Swiss-Karate-Jacke vor der Sponsorenwand der Moscow Karate Universe 2024": ["Eric in the red Swiss Karate Federation jacket in front of the sponsor wall of Moscow Karate Universe 2024", "Eric dans la veste rouge de la Swiss Karate Federation devant le mur des sponsors de la Moscow Karate Universe 2024"],
    "Eric und sein Coach legen sich vor der Sponsorenwand den Arm um die Schulter": ["Eric and his coach with their arms around each other in front of the sponsor wall", "Eric et son coach, le bras sur l’épaule, devant le mur des sponsors"],
    "Eric und sein Coach sitzen nebeneinander in der Halle, im Hintergrund die Lichtshow": ["Eric and his coach sitting side by side in the arena, the light show behind them", "Eric et son coach assis côte à côte dans la salle, le show lumineux en arrière-plan"],
    "Eric im blauen Shirt der Sport Academy Zurich vor der Sponsorenwand": ["Eric in the blue Sport Academy Zurich shirt in front of the sponsor wall", "Eric en t-shirt bleu de la Sport Academy Zurich devant le mur des sponsors"],
    "Eric im Kampfanzug mit blauen Schützern in der Aufwärmhalle, rund um ihn andere Kämpfer": ["Eric in his gi with blue protectors in the warm-up hall, other fighters around him", "Eric en kimono avec les protections bleues dans la salle d’échauffement, entouré d’autres combattants"],
    "Selfie von Eric und seinem Coach am Flughafen in Istanbul auf dem Weg nach Moskau": ["Selfie of Eric and his coach at Istanbul airport on the way to Moscow", "Selfie d’Eric et de son coach à l’aéroport d’Istanbul en route pour Moscou"],
    "Moscow Karate Universe 2024": ["Moscow Karate Universe 2024", "Moscow Karate Universe 2024"],
    "Moscow Karate Universe, Moskau, Russland, November 2024": ["Moscow Karate Universe, Moscow, Russia, November 2024", "Moscow Karate Universe, Moscou, Russie, novembre 2024"],
    "Moscow Karate Universe in Moskau, Russland": ["Moscow Karate Universe in Moscow, Russia", "Moscow Karate Universe à Moscou, Russie"],
    "Alle Stationen von den ersten Trainings bis heute, Jahr für Jahr.": ["Every milestone from the first training sessions to today, year by year.", "Toutes les étapes, des premiers entraînements à aujourd’hui, année après année."],
    "Zur Karriere": ["See my career", "Voir ma carrière"],
    "Resultate und Rangliste ansehen": ["View results and ranking", "Voir les résultats et le classement"],
    "Eric im Kumite beim Karate 1 Series A in Jakarta 2022 mit einem hohen Fusstritt gegen seinen Gegner": ["Eric in kumite at Karate 1 Series A in Jakarta 2022 with a high kick against his opponent", "Eric en kumité à la Karate 1 Series A de Jakarta 2022, avec un coup de pied haut contre son adversaire"],
    "Eric im Duell mit einem indischen Gegner, auf der Anzeigetafel SUI gegen IND": ["Eric in a bout against an Indian opponent, SUI versus IND on the scoreboard", "Eric en duel contre un adversaire indien, SUI contre IND au tableau d’affichage"],
    "Eric im Duell mit seinem Gegner aus Hongkong, der einen Fusstritt ansetzt": ["Eric in a bout with his opponent from Hong Kong, who is throwing a kick", "Eric en duel contre son adversaire de Hong Kong, qui lance un coup de pied"],
    "Eric hört seinem Coach vor dem Kampf aufmerksam zu": ["Eric listens closely to his coach before the bout", "Eric écoute attentivement son coach avant le combat"],
    "Eric und sein Coach sitzen am Mattenrand und verfolgen den Kampf": ["Eric and his coach sit at the edge of the mat watching the bout", "Eric et son coach sont assis au bord du tatami et suivent le combat"],
    "Eric senkt den Kopf und sammelt sich im Gegenlicht": ["Eric lowers his head and gathers himself, backlit", "Eric baisse la tête et se concentre à contre-jour"],
    "Eric blickt konzentriert zur Seite, im Hintergrund die Hallenlampen": ["Eric looks to the side, focused, the arena lights behind him", "Eric regarde de côté, concentré, les lampes de la salle derrière lui"],
    "Eric im Profil, ruhig und fokussiert vor dem Kampf": ["Eric in profile, calm and focused before the bout", "Eric de profil, calme et concentré avant le combat"],
    "Eric im Seitenprofil im Warm-up-Bereich": ["Eric in side profile in the warm-up area", "Eric de profil dans la zone d’échauffement"],
    "Eric schaut direkt in die Kamera, bereit für den nächsten Kampf": ["Eric looks straight into the camera, ready for his next bout", "Eric regarde droit vers l’objectif, prêt pour son prochain combat"],
    "Das Maskottchen, ein Tiger im Karate-Gi, in der Halle in Jakarta": ["The mascot, a tiger in a karate gi, in the arena in Jakarta", "La mascotte, un tigre en kimono de karaté, dans la salle de Jakarta"],
    "Schweizermeisterschaft 2025": ["Swiss Championships 2025", "Championnats de Suisse 2025"],
    "Schweizermeisterschaft 2026": ["Swiss Championships 2026", "Championnats de Suisse 2026"],
    "Neu auf der Seite": ["New on the site", "Nouveau sur le site"],
    "Folge mir auf Instagram.": ["Follow me on Instagram.", "Suivez-moi sur Instagram."],
    "Training, Turniere und alles dazwischen.": ["Training, tournaments and everything in between.", "Entraînements, tournois et tout ce qu’il y a entre les deux."],
    "@ericsskf folgen": ["Follow @ericsskf", "Suivre @ericsskf"],
    "Schweiz · Swiss Karate Federation": ["Switzerland · Swiss Karate Federation", "Suisse · Swiss Karate Federation"],
    "Zu Hause ganz vorne.": ["Leading the way at home.", "En tête à domicile."],
    "Meine Bilanz an den nationalen Turnieren des Schweizer Karateverbands: Schweizermeisterschaften, Swiss Karate League und Basel Open Masters.": ["My record at the Swiss Karate Federation’s national events: Swiss Championships, Swiss Karate League and Basel Open Masters.", "Mon bilan aux tournois nationaux de la Fédération suisse de karaté : championnats de Suisse, Swiss Karate League et Basel Open Masters."],
    "Alle Resultate anzeigen": ["Show all results", "Voir tous les résultats"],
    "Mein SKF-Profil": ["My SKF profile", "Mon profil SKF"],
    "Das ist neu.": ["What’s new.", "Les nouveautés."],
    "Schweizermeisterschaften, Sursee, Oktober 2026 · Schweizer Meister, Kumite Senior −60 kg": ["Swiss Championships, Sursee, October 2026 · Swiss Champion, senior kumite −60 kg", "Championnats de Suisse, Sursee, octobre 2026 · Champion de Suisse, kumité seniors −60 kg"],
    "Eric schreit seine Freude heraus nach einem Punkt im Final der Schweizermeisterschaft": ["Eric roars with joy after a point in the Swiss Championships final", "Eric crie sa joie après un point en finale des Championnats de Suisse"],
    "Hoher Fusstritt von Eric zum Kopf seines Gegners": ["Eric’s high kick to his opponent’s head", "Coup de pied haut d’Eric à la tête de son adversaire"],
    "Eric springt mit einem gestreckten Fusstritt auf seinen Gegner zu": ["Eric flies at his opponent with an extended kick", "Eric s’élance vers son adversaire avec un coup de pied tendu"],
    "Eric ballt nach einem Punkt die Fäuste und ruft": ["Eric clenches his fists and shouts after a point", "Eric serre les poings et crie après un point"],
    "Eric mit rotem Gürtel jubelt auf der Matte": ["Eric in the red belt celebrating on the mat", "Eric, ceinture rouge, exulte sur le tatami"],
    "Eric geht konzentriert auf die Matte": ["Eric walks onto the mat, fully focused", "Eric entre sur le tatami, concentré"],
    "Oktober 2026 · Sursee": ["October 2026 · Sursee", "Octobre 2026 · Sursee"],
    "Schweizer Meister 2026": ["Swiss Champion 2026", "Champion de Suisse 2026"],
    "Gold an der Schweizermeisterschaft im Kumite Senior −60 kg. Ein Jahr nach dem Vizemeistertitel nun ganz oben.": ["Gold at the Swiss Championships in senior kumite −60 kg. A year after finishing second, now right at the top.", "L’or aux Championnats de Suisse en kumité seniors −60 kg. Un an après mon titre de vice-champion, me voici tout en haut."],
    "1.<small>Platz Schweizermeisterschaft</small>": ["1st<small>Swiss Championships</small>", "1<sup>er</sup><small>Championnats de Suisse</small>"],
    "Schweizer Meister in Sursee <span>· Kumite Senior −60 kg</span>": ["Swiss Champion in Sursee <span>· senior kumite −60 kg</span>", "Champion de Suisse à Sursee <span>· kumité seniors −60 kg</span>"],
    "Schweizermeisterschaften, Sursee, 2025 · Vize-Schweizermeister": ["Swiss Championships, Sursee, 2025 · Swiss runner-up", "Championnats de Suisse, Sursee, 2025 · Vice-champion suisse"],
    "Eric ballt die Faust und ruft nach einem Punkt an der Schweizermeisterschaft in Sursee 2025": ["Eric clenches his fist and shouts after scoring at the Swiss Championships in Sursee 2025", "Eric serre le poing et crie après un point aux championnats de Suisse à Sursee 2025"],
    "Schlagabtausch an der Schweizermeisterschaft: Eric mit blauem Gürtel weicht dem Angriff seines Gegners aus": ["Exchange at the Swiss Championships: Eric, in the blue belt, evades his opponent’s attack", "Échange aux championnats de Suisse : Eric, ceinture bleue, esquive l’attaque de son adversaire"],
    "Eric schliesst die Augen, sein Coach hält sein Gesicht und spricht vor dem Kampf mit ihm": ["Eric closes his eyes while his coach holds his face and talks to him before the bout", "Eric ferme les yeux pendant que son coach lui tient le visage et lui parle avant le combat"],
    "Gruppenfoto des Teams mit den Trainern vor dem Sursee-2025-Banner": ["Team photo with the coaches in front of the Sursee 2025 banner", "Photo d’équipe avec les entraîneurs devant la bannière Sursee 2025"],
    "Series A Kuala Lumpur 2025": ["Series A Kuala Lumpur 2025", "Series A Kuala Lumpur 2025"],
    "Karate 1 Series A, Kuala Lumpur, Malaysia, Oktober 2025 · mit Trainingslager": ["Karate 1 Series A, Kuala Lumpur, Malaysia, October 2025 · plus training camp", "Karate 1 Series A, Kuala Lumpur, Malaisie, octobre 2025 · avec camp d’entraînement"],
    "Eric im Duell mit seinem Gegner vor der Kuala-Lumpur-2025-Wand beim Karate 1 Series A": ["Eric in a bout with his opponent in front of the Kuala Lumpur 2025 backdrop at the Karate 1 Series A", "Eric en combat contre son adversaire devant le décor Kuala Lumpur 2025 de la Karate 1 Series A"],
    "Eric in Kampfstellung vor der Sponsorenwand des Karate 1 Series A": ["Eric in fighting stance in front of the Karate 1 Series A sponsor wall", "Eric en garde devant le mur de sponsors de la Karate 1 Series A"],
    "Eric in Nahaufnahme neben seinem Gegner auf der Matte": ["Close-up of Eric next to his opponent on the mat", "Gros plan sur Eric à côté de son adversaire sur le tatami"],
    "Eric im Profil, ruhig und konzentriert vor dem Kampf, auf der Anzeigetafel SUI Timmer": ["Eric in profile, calm and focused before the bout, with SUI Timmer on the scoreboard", "Eric de profil, calme et concentré avant le combat, avec SUI Timmer sur le tableau d’affichage"],
    "Eric im Sparring-Training in Malaysia, hinter ihm wartet die Trainingsgruppe": ["Eric sparring in training in Malaysia, with the training group waiting behind him", "Eric en sparring à l’entraînement en Malaisie, le groupe attend derrière lui"],
    "Ein Trainer erklärt Eric im Trainingslager eine Übung, die Gruppe schaut zu": ["A coach explains an exercise to Eric at the training camp while the group watches", "Un coach explique un exercice à Eric au camp d’entraînement pendant que le groupe regarde"],
    "Series A Jakarta 2022": ["Series A Jakarta 2022", "Series A Jakarta 2022"],
    "Karate 1 Series A, Jakarta, Indonesien, 2022": ["Karate 1 Series A, Jakarta, Indonesia, 2022", "Karate 1 Series A, Jakarta, Indonésie, 2022"],
    "Siegerehrung an den Schweizermeisterschaften in Aarberg: vier Medaillengewinner auf dem Podest": ["Medal ceremony at the Swiss Championships in Aarberg: four medallists on the podium", "Remise des médailles aux Championnats de Suisse à Aarberg : quatre médaillés sur le podium"],
    "Schweizermeisterschaften, Aarberg, 2019 · Schweizer Meister": ["Swiss Championships, Aarberg, 2019 · Swiss champion", "Championnats de Suisse, Aarberg, 2019 · Champion de Suisse"],
    "Schweizermeisterschaft 2019": ["Swiss Championships 2019", "Championnats de Suisse 2019"],
    "Schweizer Meister": ["Swiss champion", "Champion de Suisse"],
    "Siegerehrung an den Schweizermeisterschaften in Sursee 2020: Podest mit den ersten drei Plätzen": ["Medal ceremony at the 2020 Swiss Championships in Sursee: podium with the top three", "Remise des médailles aux Championnats de Suisse 2020 à Sursee : podium des trois premiers"],
    "Schweizermeisterschaften, Sursee, 2020 · Schweizer Meister": ["Swiss Championships, Sursee, 2020 · Swiss champion", "Championnats de Suisse, Sursee, 2020 · Champion de Suisse"],
    "Schweizermeisterschaft 2020": ["Swiss Championships 2020", "Championnats de Suisse 2020"],
    "Eric auf dem obersten Podestplatz mit dem Pokal, neben ihm der Zweitplatzierte mit der Silbermedaille, an den Schweizermeisterschaften in Sursee 2022": ["Eric on the top step of the podium holding the trophy, next to the runner-up with the silver medal, at the 2022 Swiss Championships in Sursee", "Eric sur la plus haute marche du podium avec le trophée, à côté du deuxième avec la médaille d’argent, aux Championnats de Suisse 2022 à Sursee"],
    "Schweizermeisterschaften, Sursee, 2022 · Schweizer Meister": ["Swiss Championships, Sursee, 2022 · Swiss champion", "Championnats de Suisse, Sursee, 2022 · Champion de Suisse"],
    "Schweizermeisterschaft 2022": ["Swiss Championships 2022", "Championnats de Suisse 2022"],
    "Eric setzt im Kumite einen hohen Fusstritt gegen seinen Gegner an": ["Eric throws a high kick at his opponent in kumite", "Eric lance un coup de pied haut contre son adversaire en kumité"],
    "Eric im Schweizer Gi mit blauen Schützern, konzentrierter Blick auf den Gegner": ["Eric in the Swiss gi with blue protectors, eyes fixed on his opponent", "Eric en kimono suisse avec des protections bleues, le regard fixé sur son adversaire"],
    "Eric wischt sich nach dem Kampf mit dem Handschuh übers Gesicht": ["Eric wipes his face with his glove after the bout", "Eric s’essuie le visage avec son gant après le combat"],
    "Eric schreit nach einem Punkt seine Anspannung heraus, auf der Anzeigetafel SUI Timmer": ["Eric lets out a shout after scoring, SUI Timmer on the scoreboard", "Eric pousse un cri après un point, SUI Timmer au tableau d’affichage"],
    "Eric ballt im Kampf die Faust, auf der Anzeigetafel steht es 3 zu 4": ["Eric clenches his fist mid-bout, the scoreboard reads 3 to 4", "Eric serre le poing en plein combat, le tableau affiche 3 à 4"],
    "Eric im Kampf bei Gleichstand, 5 zu 5 mit zehn Sekunden auf der Uhr": ["Eric in a tied bout, 5 to 5 with ten seconds on the clock", "Eric en plein combat à égalité, 5 à 5 avec dix secondes au chrono"],
    "Eric und sein Gegner umarmen sich nach dem Kampf": ["Eric and his opponent embrace after the bout", "Eric et son adversaire s’étreignent après le combat"],
    "Basel Open Masters, 2024 · Kumite −60 kg": ["Basel Open Masters, 2024 · Kumite −60 kg", "Basel Open Masters, 2024 · Kumité −60 kg"],
    "Basel Open Masters 2024": ["Basel Open Masters 2024", "Basel Open Masters 2024"],
    "WM 2015": ["Worlds 2015", "Mondial 2015"],
    "WSKF-Weltmeisterschaft, August 2015 · Vize-Weltmeister Kata U14": ["WSKF World Championships, August 2015 · World runner-up, kata U14", "Championnats du monde WSKF, août 2015 · Vice-champion du monde, kata U14"],
    "Der junge Eric zeigt seine Medaille, neben ihm ein Trainer in der Schweizer Jacke": ["Young Eric showing his medal, a coach in a Swiss jacket beside him", "Le jeune Eric montre sa médaille, un entraîneur en veste suisse à ses côtés"],
    "Eric mit zwei Teamkollegen vor dem Turnierplakat, vorne die Medaillen": ["Eric with two teammates in front of the tournament banner, medals in the foreground", "Eric avec deux coéquipiers devant l’affiche du tournoi, les médailles au premier plan"],
    "Archiv Eric Timmer": ["Eric Timmer’s archive", "Archives d’Eric Timmer"],
    "Angaben": ["Details", "Coordonnées"],
    "Wähle oben eine Stufe, dann geht es hier weiter.": ["Choose a tier above, then continue here.", "Choisissez un niveau ci-dessus, puis continuez ici."],
    "Angaben vervollständigen": ["Complete your details", "Compléter vos informations"],
    "Herzlichen Dank für die Unterstützung! Damit ich mich persönlich bei dir bedanken kann, brauche ich ein paar Angaben.": ["Thank you so much for your support! So that I can thank you personally, I need a few details.", "Merci beaucoup pour votre soutien ! Pour pouvoir vous remercier personnellement, j’ai besoin de quelques informations."],
    "Vorname": ["First name", "Prénom"],
    "Nachname": ["Last name", "Nom"],
    "Adresse": ["Address", "Adresse"],
    "Strasse, PLZ, Ort": ["Street, postcode, town", "Rue, code postal, localité"],
    "Telefon (optional)": ["Phone (optional)", "Téléphone (facultatif)"],
    "Ich möchte die Gönner-Updates erhalten (1–2 pro Jahr mit Resultaten und Foto).": ["I’d like to receive the supporter updates (1–2 a year with results and a photo).", "Je souhaite recevoir les nouvelles destinées aux supporters (1 à 2 par an avec résultats et photo)."],
    "Mein Name darf auf der Webseite genannt werden.": ["My name may be mentioned on the website.", "Mon nom peut être mentionné sur le site."],
    "Weiter zur Zahlung": ["Continue to payment", "Continuer vers le paiement"],
    "Deine Angaben gehen über den Formular-Dienst Web3Forms direkt an mein E-Mail-Postfach.": ["Your details go straight to my email inbox via the form service Web3Forms.", "Vos informations arrivent directement dans ma boîte e-mail via le service de formulaires Web3Forms."],
    "Anmeldung abschliessen": ["Complete sign-up", "Finaliser l’inscription"],
    "Betrag": ["Amount", "Montant"],
    "Vermerk": ["Reference", "Référence"],
    "Sobald dein Beitrag angekommen ist, melde ich mich persönlich bei dir.": ["As soon as your contribution has arrived, I’ll get in touch with you personally.", "Dès que votre contribution sera arrivée, je vous contacterai personnellement."],
    "Stufe ändern": ["Change tier", "Changer de niveau"],
    "Ich möchte die Updates im WhatsApp-Kanal verfolgen (niemand sieht deine Nummer).": ["I’d like to follow the updates on the WhatsApp channel (nobody sees your number).", "Je souhaite suivre les nouvelles sur le canal WhatsApp (personne ne voit votre numéro)."],
    "Zum WhatsApp-Kanal": ["Go to the WhatsApp channel", "Rejoindre le canal WhatsApp"],
    "Wenn du dem WhatsApp-Kanal beitrittst, gelten dafür die Datenschutzbestimmungen von WhatsApp (Meta). Als Kanal-Betreiber sehe ich deine Telefonnummer dabei nicht.": ["If you join the WhatsApp channel, WhatsApp’s (Meta’s) privacy policy applies. As the channel owner, I can’t see your phone number.", "Si vous rejoignez le canal WhatsApp, les règles de confidentialité de WhatsApp (Meta) s’appliquent. En tant qu’administrateur du canal, je ne vois pas votre numéro de téléphone."],
    "WhatsApp-Kanal": ["WhatsApp channel", "Canal WhatsApp"],
    "So zahlst du per TWINT: In der TWINT-App auf «Senden» tippen, die Nummer eingeben, den Betrag und den Vermerk eintragen und bestätigen. Für die Banküberweisung nutzt du IBAN und Vermerk in deinem E-Banking.": ["How to pay with TWINT: in the TWINT app tap “Send”, enter the number, fill in the amount and the reference, and confirm. For a bank transfer, use the IBAN and the reference in your e-banking.", "Payer avec TWINT : dans l’appli TWINT, appuyez sur « Envoyer », saisissez le numéro, indiquez le montant et la référence, puis confirmez. Pour un virement bancaire, utilisez l’IBAN et la référence dans votre e-banking."],
    "Ich danke meinen Gönnerinnen und Gönnern von Herzen ♡": ["I thank my supporters from the bottom of my heart ♡", "Je remercie mes supporters de tout cœur ♡"],
    "Gönnerinnen und Gönner": ["Supporters", "Supporters"],
    "Über mich": ["About me", "À propos"],
    "Karateka aus dem Fricktal.": ["Karateka from the Fricktal.", "Karatéka du Fricktal."],
    "Kumite −60 kg im Schweizer Nationalkader. Aufgewachsen in Sisseln, zu Hause auf der Matte, mit einem klaren Ziel: <b>die Top 32 der Welt</b>.": ["Kumite −60 kg, Swiss National Team. Raised in Sisseln, at home on the mat, and chasing one clear goal: <b>the world’s top 32</b>.", "Kumité −60 kg, équipe nationale suisse. J’ai grandi à Sisseln, je suis chez moi sur le tatami et j’ai un objectif clair : <b>le top 32 mondial</b>."],
    "Zu den Erfolgen": ["See my achievements", "Voir mon palmarès"],
    "Eric Timmer mit verschränkten Armen im schwarzen T-Shirt der Swiss Karate Federation": ["Eric Timmer with crossed arms in a black Swiss Karate Federation T-shirt", "Eric Timmer, bras croisés, en t-shirt noir de la Swiss Karate Federation"],
    "Steckbrief": ["Fact sheet", "Fiche d’identité"],
    "Auf einen Blick.": ["At a glance.", "En un coup d’œil."],
    "Kategorie": ["Category", "Catégorie"],
    "Kumite −60 kg": ["Kumite −60 kg", "Kumité −60 kg"],
    "Jahrgang": ["Born", "Année de naissance"],
    "Wohnort": ["Lives in", "Domicile"],
    "Kader": ["Squad", "Cadre"],
    "Schweizer Nationalkader": ["Swiss National Team", "Équipe nationale suisse"],
    "Nr. 50 der Welt": ["No. 50 in the world", "N° 50 mondial"],
    "Erster Verein": ["First club", "Premier club"],
    "Karate seit": ["Karate since", "Karaté depuis"],
    "2009, mit sechs Jahren": ["2009, aged six", "2009, à six ans"],
    "Kaufmann EFZ bei Securitas": ["Commercial apprenticeship (Kaufmann EFZ) at Securitas", "Apprentissage d’employé de commerce CFC chez Securitas"],
    "Swiss Olympic Card Bronze · Schweizer Sporthilfe": ["Swiss Olympic Card Bronze · Swiss Sports Aid", "Swiss Olympic Card Bronze · Aide sportive suisse"],
    "Mein Stil": ["My style", "Mon style"],
    "So bin ich": ["Who I am", "Qui je suis"],
    "Vier Worte, die mich beschreiben.": ["Four words that describe me.", "Quatre mots qui me décrivent."],
    "Zielstrebig": ["Determined", "Déterminé"],
    "Mein nächstes Ziel ist klar: die Top 32 der Welt. Jeder Trainingstag bringt mich näher dahin.": ["My next goal is clear: the world’s top 32. Every day of training brings me closer.", "Mon prochain objectif est clair : le top 32 mondial. Chaque jour d’entraînement m’en rapproche."],
    "Diszipliniert": ["Disciplined", "Discipliné"],
    "Rund zehn Trainings pro Woche und daneben die Lehre. Das geht nur mit einem klaren Plan.": ["Around ten training sessions a week alongside my apprenticeship. That only works with a clear plan.", "Une dizaine d’entraînements par semaine, en plus de mon apprentissage. Cela ne fonctionne qu’avec un plan précis."],
    "Ruhig und präzise": ["Calm and precise", "Calme et précis"],
    "Ich gewinne Kämpfe nicht mit Kraft, sondern mit Timing: im richtigen Moment treffen.": ["I don’t win bouts with power, but with timing: striking at exactly the right moment.", "Je ne gagne pas mes combats par la force, mais grâce au timing : frapper au bon moment."],
    "Kämpferisch": ["A fighter", "Combatif"],
    "Verletzungen gehören dazu. Nach jeder bin ich zurückgekommen, und aufgeben ist für mich keine Option.": ["Injuries are part of the sport. I’ve come back from every one of them, and giving up is never an option for me.", "Les blessures font partie du sport. Je suis revenu après chacune d’elles, et abandonner n’est pas une option pour moi."],
    "Meine Geschichte": ["My story", "Mon histoire"],
    "Ich bin 2003 geboren und in Sisseln im Fricktal aufgewachsen. Mit sechs Jahren stand ich beim Karateclub Laufenburg zum ersten Mal auf der Matte. Seitdem hat mich Karate nicht mehr losgelassen.": ["I was born in 2003 and grew up in Sisseln in the Fricktal. At six, I stepped onto the mat for the first time at Karateclub Laufenburg. Karate hasn’t let go of me since.", "Je suis né en 2003 et j’ai grandi à Sisseln, dans le Fricktal. À six ans, je suis monté pour la première fois sur le tatami au Karateclub Laufenburg. Depuis, le karaté ne m’a plus lâché."],
    "Schon als Kind und Jugendlicher war ich international erfolgreich: 2015 Vize-Weltmeister Kata U14 an der WSKF-WM in Tokio, 2018 dreifacher Sieger am WSKF World Cup in Dublin. Bei den Schweizer Meisterschaften holte ich 2019, 2020 und 2022 den Titel.": ["I was already winning internationally as a kid: world runner-up in kata U14 at the 2015 WSKF Worlds in Tokyo, and three-time winner at the 2018 WSKF World Cup in Dublin. I won the Swiss Championships in 2019, 2020 and 2022.", "Enfant puis adolescent, je gagnais déjà à l’international : vice-champion du monde de kata U14 aux Mondiaux WSKF 2015 à Tokyo, triple vainqueur de la WSKF World Cup 2018 à Dublin. J’ai remporté les Championnats de Suisse en 2019, 2020 et 2022."],
    "Heute kämpfe ich im Kumite, −60 kg, und trainiere rund zehnmal pro Woche bei Hayabusa Karate-Do Basel. 2023 gab ich mein Debüt an EM und WM der Elite, 2024 wurde ich Fünfter an der U21-WM. Mein bisher stärkstes Resultat ist der Viertelfinal an der Europameisterschaft 2026 in Frankfurt. Im Oktober 2026 wurde ich zudem Schweizer Meister der Elite.": ["Today I compete in kumite, −60 kg, and train around ten times a week at Hayabusa Karate-Do Basel. In 2023 I made my senior debut at the European and World Championships, and in 2024 I finished fifth at the U21 Worlds. My strongest result so far is the quarter-final at the 2026 European Championships in Frankfurt. In October 2026 I also became senior Swiss Champion.", "Aujourd’hui, je combats en kumité −60 kg et je m’entraîne une dizaine de fois par semaine au Hayabusa Karate-Do Basel. En 2023, j’ai fait mes débuts chez les seniors aux Championnats d’Europe et du monde, et en 2024 j’ai terminé cinquième des Mondiaux U21. Mon meilleur résultat à ce jour est le quart de finale des Championnats d’Europe 2026 à Francfort. En octobre 2026, je suis aussi devenu champion de Suisse chez les seniors."],
    "Neben dem Sport mache ich meine Lehre als Kaufmann EFZ bei Securitas. Training, Turniere und Ausbildung unter einen Hut zu bringen, verlangt Planung. Genau das macht mich auch auf der Matte stärker.": ["Alongside sport, I’m doing my commercial apprenticeship (Kaufmann EFZ) at Securitas. Balancing training, tournaments and work takes planning – and that makes me stronger on the mat too.", "En parallèle du sport, je fais mon apprentissage d’employé de commerce CFC chez Securitas. Concilier entraînement, tournois et formation demande de l’organisation, et cela me rend aussi plus fort sur le tatami."],
    "Alle Stationen ansehen": ["See every milestone", "Voir toutes les étapes"],
    "Der Kopf kämpft mit.": ["The mind fights too.", "La tête combat aussi."],
    "Auf Weltniveau sind alle schnell, stark und gut vorbereitet. Den Unterschied macht oft, wer im entscheidenden Moment ruhig bleibt. Darum ist Mentaltraining ein fester Teil meiner Vorbereitung.": ["At world level, everyone is fast, strong and well prepared. The difference often comes down to who stays calm in the decisive moment. That’s why mental training is a key part of my preparation.", "Au niveau mondial, tout le monde est rapide, fort et bien préparé. Ce qui fait souvent la différence, c’est de rester calme au moment décisif. C’est pourquoi la préparation mentale fait partie intégrante de mon entraînement."],
    "Mein Mentalcoach ist Ray Popoola. Mit ihm arbeite ich daran, unter Druck klar zu bleiben, mich vor dem Kampf voll zu fokussieren und nach Rückschlägen schnell wieder zu mir zu finden.": ["My mental coach is Ray Popoola. With him I work on staying clear-headed under pressure, focusing fully before a bout and finding my way back quickly after setbacks.", "Mon coach mental est Ray Popoola. Avec lui, je travaille à garder la tête froide sous pression, à me concentrer pleinement avant un combat et à rebondir rapidement après un revers."],
    "Ruhe unter Druck": ["Calm under pressure", "Calme sous pression"],
    "Fokus vor dem Kampf": ["Focus before the bout", "Concentration avant le combat"],
    "Stärke nach Rückschlägen": ["Strength after setbacks", "Rebondir après un revers"],
    "Zu Ray Popoola": ["Visit Ray Popoola", "Site de Ray Popoola"],
    "Ray auf Instagram": ["Ray on Instagram", "Ray sur Instagram"],
    "Eric Timmer mit seinem Mentalcoach Ray Popoola": ["Eric Timmer with his mental coach Ray Popoola", "Eric Timmer avec son coach mental Ray Popoola"],
    "Selfie von Eric Timmer und Ray Popoola": ["Selfie of Eric Timmer and Ray Popoola", "Selfie d’Eric Timmer et Ray Popoola"],
    "Eric Timmer und Ray Popoola nach einer Sitzung": ["Eric Timmer and Ray Popoola after a session", "Eric Timmer et Ray Popoola après une séance"],
    "Mehr zum Mentaltraining": ["More on mental training", "En savoir plus sur la préparation mentale"],
    "Mein Körper in guten Händen.": ["My body in good hands.", "Mon corps entre de bonnes mains."],
    "Kumite verlangt dem Körper alles ab: Explosivität, schnelle Richtungswechsel und rund zehn Trainings pro Woche. Damit ich an den grossen Turnieren bereit bin, arbeite ich eng mit meinem Physiotherapeuten zusammen.": ["Kumite demands everything from the body: explosiveness, quick changes of direction and around ten training sessions a week. To be ready for the big tournaments, I work closely with my physiotherapist.", "Le kumité exige tout du corps : explosivité, changements de direction rapides et une dizaine d’entraînements par semaine. Pour être prêt lors des grands tournois, je travaille en étroite collaboration avec mon physiothérapeute."],
    "Stephan Henrich von Physio Henrich hält meinen Körper wettkampfbereit. Er bereitet mich gezielt auf wichtige Wettkämpfe wie die Weltmeisterschaft vor und hilft mir, nach Verletzungen stark zurückzukommen.": ["Stephan Henrich of Physio Henrich keeps my body ready to compete. He prepares me specifically for major events like the World Championships and helps me come back strong after injuries.", "Stephan Henrich, de Physio Henrich, veille à ce que mon corps soit prêt pour la compétition. Il me prépare de manière ciblée aux grands rendez-vous comme les Championnats du monde et m’aide à revenir en force après une blessure."],
    "Wettkampfbereit": ["Ready to compete", "Prêt pour la compétition"],
    "Gezielte Vorbereitung": ["Targeted preparation", "Préparation ciblée"],
    "Stark zurück nach Verletzungen": ["Back strong after injuries", "Retour en force après les blessures"],
    "Zu Physio Henrich": ["Visit Physio Henrich", "Site de Physio Henrich"],
    "Eric Timmer mit seinem Physiotherapeuten Stephan Henrich": ["Eric Timmer with his physiotherapist Stephan Henrich", "Eric Timmer avec son physiothérapeute Stephan Henrich"],
    "Eric Timmer und Stephan Henrich in der Praxis": ["Eric Timmer and Stephan Henrich at his practice", "Eric Timmer et Stephan Henrich au cabinet"],
    "Eric Timmer und Stephan Henrich mit erhobener Faust": ["Eric Timmer and Stephan Henrich, fists raised", "Eric Timmer et Stephan Henrich, poing levé"],
    "Mehr zur Physiotherapie": ["More on physiotherapy", "En savoir plus sur la physiothérapie"],
    "Neben der Matte": ["Off the mat", "Hors du tatami"],
    "Was mich sonst noch ausmacht.": ["What else makes me who I am.", "Ce qui me définit aussi."],
    "Grillieren und Kochen": ["Grilling and cooking", "Grillades et cuisine"],
    "Wenn ich nicht trainiere, stehe ich am liebsten am Grill. Kochen ist mein Ausgleich, und als Sportler weiss ich gutes Essen besonders zu schätzen.": ["When I’m not training, you’ll most likely find me at the grill. Cooking is how I switch off, and as an athlete I really value good food.", "Quand je ne m’entraîne pas, on me trouve le plus souvent derrière le grill. Cuisiner me permet de décompresser, et en tant que sportif j’apprécie particulièrement la bonne cuisine."],
    "Lehre bei Securitas": ["Apprenticeship at Securitas", "Apprentissage chez Securitas"],
    "Ich mache meine kaufmännische Lehre bei Securitas. Der Arbeitsalltag gibt mir Struktur und einen Blick über den Sport hinaus.": ["I’m doing my commercial apprenticeship at Securitas. Work gives me structure and a perspective beyond sport.", "Je fais mon apprentissage d’employé de commerce chez Securitas. Le travail me donne une structure et une perspective au-delà du sport."],
    "Lass uns vernetzen.": ["Let’s connect.", "Restons en contact."],
    "Familie": ["Family", "Famille"],
    "Ich wohne zusammen mit meinem Vater und meiner Schwester in Sisseln. Zu Hause tanke ich auf, zwischen Training, Lehre und Turnieren.": ["I live with my father and my sister in Sisseln. Home is where I recharge between training, work and tournaments.", "J’habite avec mon père et ma sœur à Sisseln. C’est à la maison que je recharge les batteries, entre entraînements, apprentissage et tournois."]
  };
  var UI = {
    nuSoon: { de: "Nächster Start", en: "Next competition", fr: "Prochaine compétition" },
    nuNow: { de: "Jetzt am Start", en: "Competing now", fr: "En compétition" },
    nuNone: { de: "Die nächsten Turniere folgen bald.", en: "My next competitions will be announced soon.", fr: "Mes prochaines compétitions seront bientôt annoncées." },
    cdDay: { de: "Tag", en: "Day", fr: "Jour" },
    cdDays: { de: "Tage", en: "Days", fr: "Jours" },
    cdH: { de: "Std.", en: "Hrs", fr: "H" },
    cdM: { de: "Min.", en: "Min", fr: "Min" },
    cdS: { de: "Sek.", en: "Sec", fr: "Sec" },
    nuInfo: { de: "Zum Turnier", en: "Tournament info", fr: "Infos du tournoi" },
    liveBtn: { de: "Livestream", en: "Live stream", fr: "Diffusion en direct" },
    liveNow: { de: "Jetzt live schauen", en: "Watch live now", fr: "Regarder en direct" },
    nuTab: { de: "Turnier und Livestream öffnen sich in einem neuen Tab. Meine Seite bleibt offen, du kommst jederzeit zurück.", en: "The tournament page and live stream open in a new tab. My site stays open, so you can come back any time.", fr: "La page du tournoi et la diffusion s’ouvrent dans un nouvel onglet. Mon site reste ouvert, vous pouvez y revenir à tout moment." },
    statement: { de: "Mit sechs Jahren stand ich zum ersten Mal auf der Matte. Heute kämpfe ich für die *Schweiz* gegen die Besten der Welt. Das alles neben meiner KV-Lehre und mit rund zehn Trainings pro Woche. Mein Ziel ist klar: ganz *an* *die* *Spitze.*", en: "I first stepped onto the mat at the age of six. Today I fight for *Switzerland* against the best in the world. All of this alongside my commercial apprenticeship, with around ten training sessions a week. My goal is clear: to make it to the very *top.*", fr: "À six ans, je suis monté pour la première fois sur le tatami. Aujourd’hui, je combats pour la *Suisse* contre les meilleurs du monde. Le tout en parallèle de mon apprentissage commercial, avec une dizaine d’entraînements par semaine. Mon objectif est clair : atteindre le *sommet.*" },
    foto: { de: "Foto", en: "Photo", fr: "Photo" },
    ua: { de: "u. a.", en: "and others", fr: "et autres" },
    catSeriesA: { de: "Series A", en: "Series A", fr: "Series A" },
    catPremier: { de: "Premier League", en: "Premier League", fr: "Premier League" },
    catEm: { de: "Europameisterschaft", en: "European Championships", fr: "Championnats d’Europe" },
    catWm: { de: "Weltmeisterschaft", en: "World Championships", fr: "Championnats du monde" },
    catQuali: { de: "WM-Quali", en: "Worlds qualifier", fr: "Qualif. mondiale" },
    catSwissLeague: { de: "Swiss League", en: "Swiss League", fr: "Swiss League" },
    catOther: { de: "Weiteres Turnier", en: "Other tournament", fr: "Autre tournoi" },
    calInfoOther: { de: "Turnier-Info", en: "Event info", fr: "Infos tournoi" },
    catSwissSm: { de: "Schweizermeisterschaft", en: "Swiss Championships", fr: "Championnats de Suisse" },
    calInfoSkf: { de: "SKF-Info", en: "SKF info", fr: "Infos SKF" },
    calMe: { de: "Ich bin am Start", en: "I’m competing", fr: "Je suis au départ" },
    calInfo: { de: "WKF-Info", en: "WKF info", fr: "Infos WKF" },
    mapHint: { de: "Tippe auf einen Punkt oder ein Land, um zum Turnier zu springen.", en: "Tap a dot or a country to jump to the tournament.", fr: "Touchez un point ou un pays pour accéder au tournoi." },
    mapZoom: { de: "Auf Turniere zoomen", en: "Zoom to tournaments", fr: "Zoomer sur les tournois" },
    mapWorld: { de: "Ganze Welt", en: "Whole world", fr: "Monde entier" },
    mapGo: { de: "Zum Turnier", en: "Go to the tournament", fr: "Voir le tournoi" },
    calEmpty: { de: "Im Moment sind keine passenden Turniere im Kalender.", en: "There are currently no matching tournaments in the calendar.", fr: "Aucun tournoi correspondant n’est actuellement au calendrier." },
    calFail: { de: "Der Kalender konnte nicht geladen werden. Du findest ihn direkt auf der WKF-Webseite: wkf.net/calendar", en: "The calendar could not be loaded. You can find it directly on the WKF website: wkf.net/calendar", fr: "Le calendrier n’a pas pu être chargé. Vous le trouverez directement sur le site de la WKF : wkf.net/calendar" },
    formMissing: { de: "Bitte fülle Name, eine gültige E-Mail-Adresse und deine Nachricht aus.", en: "Please fill in your name, a valid email address and your message.", fr: "Veuillez indiquer votre nom, une adresse e-mail valide et votre message." },
    formFailed: { de: "Das hat leider nicht geklappt. Schreib mir direkt an eric@timmer.org.", en: "Sorry, that didn’t work. Please write to me directly at eric@timmer.org.", fr: "Désolé, cela n’a pas fonctionné. Écrivez-moi directement à eric@timmer.org." },
    formMail: { de: "Stattdessen im E-Mail-Programm öffnen", en: "Open in your email app instead", fr: "Ouvrir plutôt dans votre application e-mail" },
    coThanks: { de: "Danke, {n}! Deine Anmeldung ist bei mir angekommen. Zum Abschluss überweise bitte den Beitrag:", en: "Thank you, {n}! I’ve received your sign-up. To complete it, please transfer your contribution:", fr: "Merci, {n} ! J’ai bien reçu votre inscription. Pour la finaliser, merci de virer votre contribution :" },
    coMissing: { de: "Bitte fülle Vorname, Nachname, eine gültige E-Mail-Adresse und deine Adresse aus.", en: "Please fill in your first name, last name, a valid email address and your address.", fr: "Merci d’indiquer votre prénom, votre nom, une adresse e-mail valide et votre adresse." },
    gwDot: { de: "Seite {n}", en: "Page {n}", fr: "Page {n}" },
    calRank: { de: "WKF-Weltrang Nr. {r} · {p} Punkte", en: "WKF world rank no. {r} · {p} points", fr: "Classement mondial WKF n° {r} · {p} points" },
    sending: { de: "Wird gesendet…", en: "Sending…", fr: "Envoi en cours…" },
    mailBody: { de: "Hallo Eric\n\nIch möchte deinem Gönnerclub beitreten: {t}.\n\nName:\nAdresse:\n\nLiebe Grüsse", en: "Hi Eric\n\nI’d like to join your supporters’ club: {t}.\n\nName:\nAddress:\n\nBest regards", fr: "Bonjour Eric\n\nJe souhaite rejoindre votre club des supporters : {t}.\n\nNom :\nAdresse :\n\nMeilleures salutations" },
    copied: { de: "Kopiert", en: "Copied", fr: "Copié" },
    selected: { de: "Markiert", en: "Selected", fr: "Sélectionné" },
    desc: { de: "Eric Timmer, Karateka aus Sisseln (AG). Schweizer Nationalkader, Kumite −60 kg, Nummer 50 der WKF-Weltrangliste.", en: "Eric Timmer, karateka from Sisseln, Switzerland. Swiss National Team, kumite −60 kg, number 50 in the WKF world ranking.", fr: "Eric Timmer, karatéka de Sisseln (AG). Équipe nationale suisse, kumité −60 kg, numéro 50 du classement mondial WKF." }
  };
  var LANGS = ['de', 'en', 'fr'], lang = 'de';
  var i18nText = [], i18nAttr = [];
  Array.prototype.forEach.call(document.querySelectorAll('body *'), function (el) {
    if (el.tagName === 'SCRIPT' || el.id === 'statement') return;
    var h = el.innerHTML.trim();
    if (Object.prototype.hasOwnProperty.call(D, h)) i18nText.push([el, h]);
    ['alt', 'aria-label', 'data-sub', 'placeholder'].forEach(function (a) {
      var v = el.getAttribute(a);
      if (v && Object.prototype.hasOwnProperty.call(D, v)) i18nAttr.push([el, a, v]);
    });
  });
  function tr(k) { return lang === 'de' ? k : D[k][lang === 'en' ? 0 : 1]; }
  function T(k) { return UI[k][lang]; }

  /* Wort-für-Wort-Statement (*Wort* = rot) */
  var st = document.getElementById('statement'), wEls = [];
  function renderStatement(raw) {
    if (!st) return;
    st.innerHTML = raw.split(/\s+/).map(function (w) {
      var hl = /\*/.test(w);
      return '<span class="w' + (hl ? ' hl' : '') + '">' + w.replace(/\*/g, '') + '</span>';
    }).join(' ');
    wEls = Array.prototype.slice.call(st.querySelectorAll('.w'));
  }
  renderStatement(UI.statement.de);

  /* Reveal nur für Elemente, die beim Laden unterhalb des Bildschirms liegen */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.r'));
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.remove('pre'); onReveal(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top > vh) { el.classList.add('pre'); io.observe(el); }
    });
  }

  /* Weltrang-Marker: läuft beim Einblenden von 100 auf 50 */
  var me = document.getElementById('me'), tb = document.getElementById('trackbox');
  if (!reduce && tb && me && tb.classList.contains('pre')) { me.style.transition = 'none'; me.style.left = '98%'; void me.offsetWidth; me.style.transition = ''; }
  function onReveal(el) { if (tb && me && el === tb) me.style.left = '50%'; }

  /* Scroll: Panel-Zoom + Statement aufleuchten */
  var panel = document.getElementById('panel');
  function onScroll() {
    vh = window.innerHeight;
    if (!reduce && panel) {
      var r = panel.getBoundingClientRect();
      var k = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      panel.style.transform = 'scale(' + (0.94 + 0.06 * k) + ')';
    }
    if (!st) return;
    var s = st.getBoundingClientRect();
    var p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - s.top) / (s.height + vh * 0.35)));
    var n = Math.round(p * wEls.length);
    for (var i = 0; i < wEls.length; i++) wEls[i].classList.toggle('on', i < n);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* Galerie */
  var g = document.getElementById('gallery'), prev = document.getElementById('prev'), next = document.getElementById('next'), dots = document.getElementById('dots');
  if (g) (function () {
  var cards = Array.prototype.slice.call(g.children);
  cards.forEach(function () { dots.appendChild(document.createElement('i')); });
  function step() { return cards[0].getBoundingClientRect().width + 20; }
  prev.addEventListener('click', function () { g.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
  next.addEventListener('click', function () { g.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
  function gal() {
    var max = g.scrollWidth - g.clientWidth;
    prev.disabled = g.scrollLeft < 4;
    next.disabled = g.scrollLeft > max - 4;
    var idx = Math.round(g.scrollLeft / step());
    if (g.scrollLeft > max - 4) idx = cards.length - 1;
    Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle('on', i === idx); });
  }
  g.addEventListener('scroll', gal, { passive: true });
  window.addEventListener('resize', gal);
  gal();
  })();

  /* Galerie-Tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var galsub = document.getElementById('galsub');
  var thumbs = [];
  var curPanel = null;
  function useGallery(panel) {
    curPanel = panel;
    thumbs = Array.prototype.slice.call(panel.querySelectorAll('.gi'));
    if (galsub) galsub.innerHTML = panel.getAttribute('data-sub');
    var cid = panel.getAttribute('data-credit') || 'cr-kw';
    ['cr-kw', 'cr-skf', 'cr-paris', 'cr-priv', 'cr-wm23', 'cr-jem23'].forEach(function (id) { var c = document.getElementById(id); if (c) c.hidden = id !== cid; });
  }
  function centerTab(t) {
    var bar = t.parentNode, tr = t.getBoundingClientRect(), br = bar.getBoundingClientRect();
    bar.scrollLeft += (tr.left + tr.width / 2) - (br.left + br.width / 2);
  }
  window.addEventListener('load', function () {
    var on = document.querySelector('.tab[aria-selected="true"]');
    if (on) centerTab(on);
  });
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      centerTab(t);
      tabs.forEach(function (o) {
        var on = o === t, p = document.getElementById(o.getAttribute('aria-controls'));
        o.setAttribute('aria-selected', on ? 'true' : 'false');
        p.hidden = !on;
        if (on) { p.classList.remove('fade'); void p.offsetWidth; p.classList.add('fade'); useGallery(p); }
      });
    });
  });
  document.querySelectorAll('.masonry .gi').forEach(function (b) {
    b.addEventListener('click', function () { openLb(thumbs.indexOf(b)); });
  });
  var emgal = document.querySelector('.masonry[role="tabpanel"]:not([hidden])') || document.getElementById('emgal');
  if (emgal) useGallery(emgal);
  /* Galerie direkt mit einem Turnier öffnen: galerie.html#em / #basel / #skl / #paris / #wm */
  var hashTab = { '#em': 'tab-em', '#sm2026': 'tab-sm26', '#basel': 'tab-bom', '#skl': 'tab-skl', '#paris': 'tab-paris', '#wm': 'tab-wm', '#wm2015': 'tab-wm15', '#wm2023': 'tab-wm23', '#jem2023': 'tab-jem23', '#em2024': 'tab-em24', '#basel2022': 'tab-bom22', '#zadar2024': 'tab-emz24', '#yerevan2025': 'tab-emy25', '#basel2025': 'tab-bom25', '#wskf2018': 'tab-wc18', '#moskau2024': 'tab-mku24', '#jakarta2022': 'tab-jak22', '#kualalumpur2025': 'tab-kl25', '#sm2025': 'tab-sm25', '#sm2019': 'tab-sm19', '#sm2020': 'tab-sm20', '#sm2022': 'tab-sm22', '#basel2024': 'tab-bom24' }[location.hash];
  if (hashTab && document.getElementById(hashTab)) document.getElementById(hashTab).click();

  /* Foto-Lightbox */
  var lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg'), lbcap = document.getElementById('lbcap'), lbcount = document.getElementById('lbcount');
  var cur = 0, lastFocus = null;
  function show(i) {
    cur = (i + thumbs.length) % thumbs.length;
    var t = thumbs[cur].querySelector('img');
    lbimg.src = t.getAttribute('src').replace('-sm.jpg', '.jpg');
    lbimg.alt = t.alt;
    lbcap.textContent = t.alt + ' · ' + T('foto') + ': ' + (curPanel && curPanel.getAttribute('data-by') || 'Kjetil Waber') + (curPanel && curPanel.hasAttribute('data-by-more') ? ' ' + T('ua') : '');
    lbcount.textContent = (cur + 1) + ' / ' + thumbs.length;
    var nx = new Image(); nx.src = thumbs[(cur + 1) % thumbs.length].querySelector('img').getAttribute('src').replace('-sm.jpg', '.jpg');
  }
  function openLb(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lbx').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  if (lb) {
  document.getElementById('lbx').addEventListener('click', closeLb);
  document.getElementById('lbp').addEventListener('click', function () { show(cur - 1); });
  document.getElementById('lbn').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE') closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'ArrowLeft') show(cur - 1);
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });
  }

  /* E-Mail kopieren */
  var btn = document.getElementById('copy'), mail = document.getElementById('mail');
  if (btn) btn.addEventListener('click', function () {
    var done = function () { btn.textContent = T('copied'); setTimeout(function () { btn.textContent = tr('Kopieren'); }, 1800); };
    var fallback = function () { var rg = document.createRange(); rg.selectNodeContents(mail); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rg); btn.textContent = T('selected'); };
    try { navigator.clipboard.writeText(mail.textContent).then(done, fallback); } catch (e) { fallback(); }
  });

  /* Gönnerclub */
  var tiers = Array.prototype.slice.call(document.querySelectorAll('.tier'));
  var curTier = null;
  var coGrid = document.getElementById('co-grid'), coEmpty = document.getElementById('co-empty'), coForm = document.getElementById('co-form'), coPay = document.getElementById('co-pay');
  function setStep(n) {
    Array.prototype.forEach.call(document.querySelectorAll('.co-steps li'), function (li) {
      var s = +li.getAttribute('data-s');
      li.classList.toggle('on', s === n); li.classList.toggle('done', s < n);
    });
  }
  function tierData() {
    var q = function (c) { return curTier.querySelector(c); };
    return { name: q('.t-name').textContent, price: q('.t-price').textContent, per: q('.t-per').textContent, key: curTier.getAttribute('data-tier'), perks: q('.t-perk').innerHTML, img: q('.t-photo img') };
  }
  function refreshJoin() {
    if (!curTier || !coGrid) return;
    var d = tierData();
    coEmpty.hidden = true; coGrid.hidden = false;
    document.getElementById('co-tier').textContent = d.name;
    document.getElementById('co-price').textContent = d.price;
    document.getElementById('co-per').textContent = d.per;
    document.getElementById('co-perks').innerHTML = d.perks;
    var img = document.getElementById('co-img');
    if (d.img) { img.src = d.img.currentSrc || d.img.src; }
    var amt = d.price.replace(/[^0-9]/g, '');
    document.getElementById('co-amt').textContent = d.price;
    document.getElementById('co-amt-cp').setAttribute('data-copy', amt);
    document.getElementById('co-pub-ck').hidden = !(d.key === 'silber' || d.key === 'gold' || d.key === 'platin');
    if (!coPay.hidden) fillPay();
  }
  function fullName() { return (document.getElementById('co-first').value + ' ' + document.getElementById('co-last').value).trim(); }
  function fillPay() {
    var ref = 'Gönnerclub, ' + fullName();
    document.getElementById('co-ref').textContent = ref;
    document.getElementById('co-ref-cp').setAttribute('data-copy', ref);
    document.getElementById('co-thanks').textContent = T('coThanks').replace('{n}', document.getElementById('co-first').value.trim());
  }
  function tierLabel() {
    return curTier ? curTier.querySelector('.t-name').textContent + ' (' + curTier.querySelector('.t-price').textContent + ', ' + curTier.querySelector('.t-per').textContent + ')' : '';
  }

  /* Weltrang klein auf der Kalenderseite (Zahlen kommen aus assets/ranking.json, wird täglich aktualisiert) */
  var rankEl = document.getElementById('cal-rank'), rankData = null;
  function renderRank() {
    if (!rankEl || !rankData) return;
    rankEl.textContent = T('calRank').replace('{r}', rankData.rank).replace('{p}', rankData.points);
    rankEl.hidden = false;
  }
  if (rankEl) {
    fetch('assets/ranking.json?d=' + new Date().toISOString().slice(0, 10), { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.rank && d.points) { rankData = d; renderRank(); } })
      .catch(function () {});
  }

  /* Gönner-Wand: Namen aus assets/goenner.json, automatisch weiterschaltend und per Pfeil/Punkt bedienbar */
  var gw = { box: document.getElementById('gwall'), view: document.getElementById('gw-view'), dots: document.getElementById('gw-dots'),
    prev: document.getElementById('gw-prev'), next: document.getElementById('gw-next'), names: [], slides: [], i: 0, timer: 0, hold: false };
  function gwPer() { return window.innerWidth < 720 ? 3 : 5; }
  function gwShow(n) {
    if (!gw.slides.length) return;
    gw.i = (n + gw.slides.length) % gw.slides.length;
    gw.slides.forEach(function (el, k) { el.classList.toggle('on', k === gw.i); el.setAttribute('aria-hidden', k === gw.i ? 'false' : 'true'); });
    Array.prototype.forEach.call(gw.dots.children, function (d, k) { d.setAttribute('aria-current', k === gw.i ? 'true' : 'false'); });
  }
  function gwStop() { if (gw.timer) { clearInterval(gw.timer); gw.timer = 0; } }
  function gwPlay() {
    gwStop();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || gw.slides.length < 2 || gw.hold) return;
    gw.timer = setInterval(function () { if (!document.hidden) gwShow(gw.i + 1); }, 4500);
  }
  function gwBuild() {
    if (!gw.box || !gw.names.length) return;
    var per = gwPer(), keep = gw.i;
    gw.view.innerHTML = ''; gw.dots.innerHTML = ''; gw.slides = [];
    for (var a = 0; a < gw.names.length; a += per) {
      var p = document.createElement('p'); p.className = 'gw-slide';
      gw.names.slice(a, a + per).forEach(function (n) { var s = document.createElement('span'); s.textContent = n; p.appendChild(s); });
      gw.view.appendChild(p); gw.slides.push(p);
      var d = document.createElement('button'); d.type = 'button'; d.className = 'gw-dot';
      d.setAttribute('aria-label', T('gwDot').replace('{n}', gw.slides.length));
      (function (k) { d.addEventListener('click', function () { gwShow(k); gwPlay(); }); })(gw.slides.length - 1);
      gw.dots.appendChild(d);
    }
    var many = gw.slides.length > 1;
    gw.prev.hidden = gw.next.hidden = gw.dots.hidden = !many;
    gwShow(Math.min(keep, gw.slides.length - 1));
    gwPlay();
  }
  if (gw.box) {
    fetch('assets/goenner.json?d=' + new Date().toISOString().slice(0, 10), { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        gw.names = (d && d.names || []).filter(function (n) { return typeof n === 'string' && n.trim(); });
        if (!gw.names.length) return;
        gw.box.hidden = false; gwBuild();
      }).catch(function () {});
    gw.prev.addEventListener('click', function () { gwShow(gw.i - 1); gwPlay(); });
    gw.next.addEventListener('click', function () { gwShow(gw.i + 1); gwPlay(); });
    ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { gw.box.addEventListener(ev, function () { gw.hold = true; gwStop(); }, { passive: true }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { gw.box.addEventListener(ev, function () { gw.hold = false; gwPlay(); }); });
    gw.box.addEventListener('touchend', function () { setTimeout(function () { gw.hold = false; gwPlay(); }, 6000); }, { passive: true });
    gw.box.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { gwShow(gw.i - 1); gwPlay(); } else if (e.key === 'ArrowRight') { gwShow(gw.i + 1); gwPlay(); } });
    var sx = null;
    gw.view.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    gw.view.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) { gwShow(gw.i + (dx < 0 ? 1 : -1)); gwPlay(); } }, { passive: true });
    var lastPer = gwPer();
    window.addEventListener('resize', function () { var n = gwPer(); if (n !== lastPer) { lastPer = n; gw.i = 0; gwBuild(); } });
  }

  /* Kontaktfenster: Nachricht geht über Web3Forms direkt in Erics Postfach */
  var dlg = document.getElementById('cdlg'), cform = document.getElementById('cform'), cdone = document.getElementById('cf-done');
  var cErr = document.getElementById('cf-err'), cSend = document.getElementById('cf-send');
  var fName = document.getElementById('cf-name'), fMail = document.getElementById('cf-email'), fTopic = document.getElementById('cf-topic'), fMsg = document.getElementById('cf-msg');
  function openContact(topic, msg) {
    cform.hidden = false; cdone.hidden = true; cErr.hidden = true;
    if (topic) fTopic.value = topic;
    if (typeof msg === 'string') fMsg.value = msg;
    if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { location.hash = '#kontakt'; return; }
    setTimeout(function () { (fName.value ? fMsg : fName).focus(); }, 50);
  }
  /* Medien-Seite: «Text kopieren» (data-copy = ID des Textes) */
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var src = document.getElementById(b.getAttribute('data-copy')); if (!src) return;
      var txt = Array.prototype.map.call(src.querySelectorAll('p').length ? src.querySelectorAll('p') : [src], function (p) { return p.innerText.trim(); }).join('\n\n');
      var old = b.innerHTML;
      function done() { b.textContent = T('copied'); setTimeout(function () { b.innerHTML = old; }, 1600); }
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () {}); 
    });
  });
  function closeContact() { if (dlg.open) dlg.close(); }
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); openContact(el.getAttribute('data-contact') || undefined); });
  });
  document.getElementById('cdx').addEventListener('click', closeContact);
  document.getElementById('cf-close').addEventListener('click', closeContact);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeContact(); });
  cform.addEventListener('input', function () { cErr.hidden = true; });
  cform.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = fName.value.trim(), mail = fMail.value.trim(), msg = fMsg.value.trim();
    if (!name || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { cErr.textContent = T('formMissing'); cErr.hidden = false; return; }
    cErr.hidden = true; cSend.disabled = true; cSend.textContent = T('sending');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: '23bdc631-34a0-4bd0-be37-fd5a39ea0e4b',
        subject: 'Webseite: ' + fTopic.value + ' von ' + name,
        from_name: 'erictimmer.ch',
        name: name, email: mail, replyto: mail,
        Thema: fTopic.value, Sprache: lang.toUpperCase(),
        message: msg,
        botcheck: document.getElementById('cf-honey').value
      })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && (d.success === true || d.success === 'true')) {
        cform.hidden = true; cdone.hidden = false; cform.reset();
      } else { throw new Error((d && d.message) || 'failed'); }
    }).catch(function (err) {
      try { console.warn('Kontaktformular:', err); } catch (e) {}
      var subj = 'Webseite: ' + fTopic.value + ' von ' + name;
      var body = msg + '\n\n' + name + ' <' + mail + '>';
      cErr.textContent = T('formFailed') + ' ';
      var a = document.createElement('a');
      a.href = 'mailto:eric@timmer.org?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
      a.textContent = T('formMail');
      cErr.appendChild(a); cErr.hidden = false;
    }).then(function () { cSend.disabled = false; cSend.textContent = tr('Nachricht senden'); });
  });
  tiers.forEach(function (t) {
    t.addEventListener('click', function () {
      tiers.forEach(function (o) { o.setAttribute('aria-pressed', o === t ? 'true' : 'false'); });
      curTier = t;
      if (coPay && !coPay.hidden) { coPay.hidden = true; coForm.hidden = false; }
      refreshJoin();
      setStep(2);
      var co = document.getElementById('checkout');
      if (co) co.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  var coChange = document.getElementById('co-change');
  if (coChange) coChange.addEventListener('click', function () {
    var g = document.getElementById('goenner'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setStep(1);
  });
  if (coForm) {
    var coErr = document.getElementById('co-err'), coSend = document.getElementById('co-send');
    coForm.addEventListener('input', function () { coErr.hidden = true; });
    coForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!curTier) return;
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var first = v('co-first'), last = v('co-last'), mail = v('co-mail'), adr = v('co-adr');
      if (!first || !last || !adr || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { coErr.textContent = T('coMissing'); coErr.hidden = false; return; }
      var d = tierData(), name = first + ' ' + last;
      var fields = {
        Stufe: d.name, Betrag: d.price, Rhythmus: d.per, Name: name, 'E-Mail': mail, Adresse: adr,
        Telefon: v('co-tel') || '–',
        Gönner_Updates: document.getElementById('co-upd').checked ? 'Ja' : 'Nein',
        WhatsApp_Kanal: document.getElementById('co-wa-ck').checked ? 'Ja' : 'Nein',
        Namensnennung_Webseite: document.getElementById('co-pub-ck').hidden ? '–' : (document.getElementById('co-pub').checked ? 'Ja' : 'Nein'),
        Sprache: lang.toUpperCase()
      };
      var subj = 'Gönnerclub-Anmeldung: ' + d.name + ' (' + d.price + ') von ' + name;
      coErr.hidden = true; coSend.disabled = true; coSend.textContent = T('sending');
      var msg = Object.keys(fields).map(function (k) { return k.replace(/_/g, ' ') + ': ' + fields[k]; }).join('\n');
      var payload = { access_key: '23bdc631-34a0-4bd0-be37-fd5a39ea0e4b', subject: subj, from_name: 'erictimmer.ch', name: name, email: mail, replyto: mail, message: msg, botcheck: document.getElementById('co-honey').value };
      Object.keys(fields).forEach(function (k) { payload[k] = fields[k]; });
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); }).then(function (res) {
          if (!(res && (res.success === true || res.success === 'true'))) throw new Error((res && res.message) || 'failed');
          coForm.hidden = true; coPay.hidden = false; fillPay(); setStep(3);
          document.getElementById('co-wa').hidden = !document.getElementById('co-wa-ck').checked;
          document.getElementById('checkout').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }).catch(function (err) {
          try { console.warn('Gönnerclub-Anmeldung:', err); } catch (x) {}
          coErr.textContent = T('formFailed') + ' ';
          var a = document.createElement('a');
          a.href = 'mailto:eric@timmer.org?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(msg);
          a.textContent = T('formMail');
          coErr.appendChild(a); coErr.hidden = false;
        }).then(function () { coSend.disabled = false; coSend.textContent = tr('Weiter zur Zahlung'); });
    });
  }

  document.querySelectorAll('.payrow .cp').forEach(function (b) {
    b.addEventListener('click', function () {
      var val = b.getAttribute('data-copy'), row = b.parentNode.querySelector('.pv');
      var ok = function () { b.textContent = T('copied'); setTimeout(function () { b.textContent = tr('Kopieren'); }, 1800); };
      var fb = function () { var rg = document.createRange(); rg.selectNodeContents(row); var s = window.getSelection(); s.removeAllRanges(); s.addRange(rg); b.textContent = T('selected'); };
      try { navigator.clipboard.writeText(val).then(ok, fb); } catch (e) { fb(); }
    });
  });

  /* Turnierkalender (Daten: assets/calendar.json, täglich von der WKF abgeglichen) */
  var CAL = null, calFail = false, calFilter = 'all';
  var CAL_LOC = { de: 'de-CH', en: 'en-GB', fr: 'fr-CH' };
  var CAL_CAT = { 'series-a': 'catSeriesA', 'premier-league': 'catPremier', em: 'catEm', wm: 'catWm', quali: 'catQuali', 'swiss-league': 'catSwissLeague', 'swiss-sm': 'catSwissSm', other: 'catOther' };
  function calDate(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function calMon(d, style) { return d.toLocaleDateString(CAL_LOC[lang], { month: style }).replace(/\./g, ''); }
  function calDay(d) { return d.getDate() + (lang === 'de' ? '.' : ''); }
  function calRange(a, b) {
    if (a.getTime() === b.getTime()) return calDay(a) + ' ' + calMon(a, 'long') + ' ' + a.getFullYear();
    if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) return calDay(a) + '–' + calDay(b) + ' ' + calMon(a, 'long') + ' ' + a.getFullYear();
    return calDay(a) + ' ' + calMon(a, 'short') + ' – ' + calDay(b) + ' ' + calMon(b, 'short') + ' ' + b.getFullYear();
  }
  function calEl(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* Weltkarte im Kalender (Karte: assets/worldmap.json, Equal-Earth-Projektion, Natural Earth) */
  var MAP = null, mapReq = false, mapList = [], mapSel = null, mapZoomed = window.innerWidth < 700, mapVB = null, mapAnim = 0;
  var CITY = {
    tbilisi: [41.72, 44.79], bratislava: [48.15, 17.11], istanbul: [41.01, 28.98], rome: [41.9, 12.5], roma: [41.9, 12.5], marseille: [43.3, 5.37], tarragona: [41.12, 1.25],
    astana: [51.17, 71.43], rabat: [34.02, -6.83], amman: [31.95, 35.93], salzburg: [47.81, 13.04], tangier: [35.77, -5.8],
    'milano bergamo': [45.55, 9.4], milano: [45.46, 9.19], milan: [45.46, 9.19], bergamo: [45.7, 9.67], madrid: [40.42, -3.7], paris: [48.86, 2.35],
    budapest: [47.5, 19.04], baku: [40.41, 49.87], cairo: [30.04, 31.24], dubai: [25.2, 55.27], tokyo: [35.68, 139.69], 'kuala lumpur': [3.14, 101.69],
    moscow: [55.75, 37.62], sursee: [47.17, 8.11], kreuzlingen: [47.65, 9.18], biel: [47.14, 7.25], 'züri oberland': [47.3, 8.76], kriens: [47.03, 8.28], jakarta: [-6.2, 106.85], guadalajara: [20.67, -103.35], lima: [-12.05, -77.04], 'santiago de chile': [-33.45, -70.67], cairns: [-16.92, 145.77]
  };
  var CTRY = { 'türkiye': 'Turkey', turkiye: 'Turkey', usa: 'United States of America', 'united states': 'United States of America', 'czech republic': 'Czechia', korea: 'South Korea', 'republic of korea': 'South Korea', uae: 'United Arab Emirates', 'bosnia and herzegovina': 'Bosnia and Herz.', 'dominican republic': 'Dominican Rep.', 'north macedonia': 'North Macedonia', 'hong kong': 'China', 'chinese taipei': 'Taiwan' };
  var EG = { A1: 1.340264, A2: -0.081106, A3: 0.000893, A4: 0.003796, M: Math.sqrt(3) / 2 };
  function mapXY(lat, lon) {
    var l = Math.asin(EG.M * Math.sin(lat * Math.PI / 180)), l2 = l * l, l6 = l2 * l2 * l2, lam = lon * Math.PI / 180;
    var x = lam * Math.cos(l) / (EG.M * (EG.A1 + 3 * EG.A2 * l2 + l6 * (7 * EG.A3 + 9 * EG.A4 * l2)));
    var y = l * (EG.A1 + EG.A2 * l2 + l6 * (EG.A3 + EG.A4 * l2));
    return [MAP.k * x + MAP.tx, -MAP.k * y + MAP.ty];
  }
  function svgEl(tag, attrs) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  /* Ortsnamen und Turniernamen aus dem Kalender in der gewählten Sprache (Daten kommen englisch bzw. deutsch) */
  var LOC_C = { switzerland: ['Schweiz', 'Switzerland', 'Suisse'], georgia: ['Georgien', 'Georgia', 'Géorgie'], spain: ['Spanien', 'Spain', 'Espagne'], jordan: ['Jordanien', 'Jordan', 'Jordanie'], austria: ['Österreich', 'Austria', 'Autriche'], russia: ['Russland', 'Russia', 'Russie'], turkey: ['Türkei', 'Turkey', 'Turquie'], 'türkiye': ['Türkei', 'Türkiye', 'Turquie'], turkiye: ['Türkei', 'Türkiye', 'Turquie'], italy: ['Italien', 'Italy', 'Italie'], france: ['Frankreich', 'France', 'France'], morocco: ['Marokko', 'Morocco', 'Maroc'], kazakhstan: ['Kasachstan', 'Kazakhstan', 'Kazakhstan'], germany: ['Deutschland', 'Germany', 'Allemagne'], egypt: ['Ägypten', 'Egypt', 'Égypte'], 'united arab emirates': ['Vereinigte Arabische Emirate', 'United Arab Emirates', 'Émirats arabes unis'], uae: ['Vereinigte Arabische Emirate', 'United Arab Emirates', 'Émirats arabes unis'], japan: ['Japan', 'Japan', 'Japon'], malaysia: ['Malaysia', 'Malaysia', 'Malaisie'], indonesia: ['Indonesien', 'Indonesia', 'Indonésie'], mexico: ['Mexiko', 'Mexico', 'Mexique'], chile: ['Chile', 'Chile', 'Chili'], peru: ['Peru', 'Peru', 'Pérou'], australia: ['Australien', 'Australia', 'Australie'], china: ['China', 'China', 'Chine'], hungary: ['Ungarn', 'Hungary', 'Hongrie'], azerbaijan: ['Aserbaidschan', 'Azerbaijan', 'Azerbaïdjan'], portugal: ['Portugal', 'Portugal', 'Portugal'], croatia: ['Kroatien', 'Croatia', 'Croatie'], armenia: ['Armenien', 'Armenia', 'Arménie'], cyprus: ['Zypern', 'Cyprus', 'Chypre'], netherlands: ['Niederlande', 'Netherlands', 'Pays-Bas'], greece: ['Griechenland', 'Greece', 'Grèce'], 'czech republic': ['Tschechien', 'Czech Republic', 'Tchéquie'], czechia: ['Tschechien', 'Czechia', 'Tchéquie'], slovakia: ['Slowakei', 'Slovakia', 'Slovaquie'], slovenia: ['Slowenien', 'Slovenia', 'Slovénie'], serbia: ['Serbien', 'Serbia', 'Serbie'], poland: ['Polen', 'Poland', 'Pologne'], belgium: ['Belgien', 'Belgium', 'Belgique'], ireland: ['Irland', 'Ireland', 'Irlande'], 'united kingdom': ['Grossbritannien', 'United Kingdom', 'Royaume-Uni'], england: ['England', 'England', 'Angleterre'], usa: ['USA', 'USA', 'États-Unis'], 'united states': ['USA', 'United States', 'États-Unis'], canada: ['Kanada', 'Canada', 'Canada'], brazil: ['Brasilien', 'Brazil', 'Brésil'], india: ['Indien', 'India', 'Inde'], iran: ['Iran', 'Iran', 'Iran'], 'saudi arabia': ['Saudi-Arabien', 'Saudi Arabia', 'Arabie saoudite'], qatar: ['Katar', 'Qatar', 'Qatar'], uzbekistan: ['Usbekistan', 'Uzbekistan', 'Ouzbékistan'], 'south korea': ['Südkorea', 'South Korea', 'Corée du Sud'], korea: ['Südkorea', 'South Korea', 'Corée du Sud'], thailand: ['Thailand', 'Thailand', 'Thaïlande'], singapore: ['Singapur', 'Singapore', 'Singapour'], 'hong kong': ['Hongkong', 'Hong Kong', 'Hong Kong'], tunisia: ['Tunesien', 'Tunisia', 'Tunisie'], algeria: ['Algerien', 'Algeria', 'Algérie'], 'north macedonia': ['Nordmazedonien', 'North Macedonia', 'Macédoine du Nord'], 'bosnia and herzegovina': ['Bosnien und Herzegowina', 'Bosnia and Herzegovina', 'Bosnie-Herzégovine'], montenegro: ['Montenegro', 'Montenegro', 'Monténégro'], bulgaria: ['Bulgarien', 'Bulgaria', 'Bulgarie'], romania: ['Rumänien', 'Romania', 'Roumanie'], ukraine: ['Ukraine', 'Ukraine', 'Ukraine'], finland: ['Finnland', 'Finland', 'Finlande'], sweden: ['Schweden', 'Sweden', 'Suède'], norway: ['Norwegen', 'Norway', 'Norvège'], denmark: ['Dänemark', 'Denmark', 'Danemark'], latvia: ['Lettland', 'Latvia', 'Lettonie'], lithuania: ['Litauen', 'Lithuania', 'Lituanie'], estonia: ['Estland', 'Estonia', 'Estonie'], luxembourg: ['Luxemburg', 'Luxembourg', 'Luxembourg'], 'dominican republic': ['Dominikanische Republik', 'Dominican Republic', 'République dominicaine'] };
  var LOC_T = { tbilisi: ['Tbilisi', 'Tbilisi', 'Tbilissi'], moscow: ['Moskau', 'Moscow', 'Moscou'], salzburg: ['Salzburg', 'Salzburg', 'Salzbourg'], rome: ['Rom', 'Rome', 'Rome'], roma: ['Rom', 'Rome', 'Rome'], milano: ['Mailand', 'Milan', 'Milan'], milan: ['Mailand', 'Milan', 'Milan'], 'milano bergamo': ['Mailand/Bergamo', 'Milan/Bergamo', 'Milan/Bergame'], bergamo: ['Bergamo', 'Bergamo', 'Bergame'], tangier: ['Tanger', 'Tangier', 'Tanger'], cairo: ['Kairo', 'Cairo', 'Le Caire'], venice: ['Venedig', 'Venice', 'Venise'], 'a coruña': ['A Coruña', 'A Coruña', 'La Corogne'], biel: ['Biel', 'Biel', 'Bienne'], 'züri oberland': ['Zürcher Oberland', 'Zurich Oberland', 'Oberland zurichois'], yerevan: ['Yerevan', 'Yerevan', 'Erevan'], istanbul: ['Istanbul', 'Istanbul', 'Istanbul'], frankfurt: ['Frankfurt', 'Frankfurt', 'Francfort'] };
  function locIdx() { return lang === 'en' ? 1 : lang === 'fr' ? 2 : 0; }
  function evCity(e) {
    if (!e.city) return '';
    var i = locIdx();
    return e.city.split(',').map(function (s, n, all) {
      var k = s.trim(), m = (n === all.length - 1 ? LOC_C : LOC_T)[k.toLowerCase()];
      return m ? m[i] : k;
    }).join(', ');
  }
  function evName(e) {
    var n = String(e.name || '');
    if (lang !== 'de') n = n.replace(/^Schweizermeisterschaft(en)?\b/, lang === 'en' ? 'Swiss Championships' : 'Championnats de Suisse');
    return n.replace('Karate One ', 'Karate 1 ');
  }
  function mapCountry(e) {
    var p = (e.city || '').split(','), c = (p[p.length - 1] || '').trim();
    return CTRY[c.toLowerCase()] || c;
  }
  function mapPos(e) {
    var p = (e.city || '').split(','), city = (p[0] || '').trim().toLowerCase();
    if (CITY[city]) return mapXY(CITY[city][0], CITY[city][1]);
    var path = MAP.paths[mapCountry(e)];
    if (path) { var b = path.getBBox(); return [b.x + b.width / 2, b.y + b.height / 2]; }
    return null;
  }
  function mapSetVB(x, y, w, h) {
    mapVB = [x, y, w, h];
    var svg = document.querySelector('#calmap svg'); if (!svg) return;
    svg.setAttribute('viewBox', x + ' ' + y + ' ' + w + ' ' + h);
    var px = svg.getBoundingClientRect().width || 480, u = w / px, d = Math.min(6, 3.2 + (MAP.w / w - 1) * 1.2);
    Array.prototype.forEach.call(svg.querySelectorAll('.mk'), function (g) {
      g.querySelector('.dot').setAttribute('r', (d * u).toFixed(2));
      g.querySelector('.ring').setAttribute('r', ((d + 3.5) * u).toFixed(2));
      g.querySelector('.hit').setAttribute('r', ((d > 4.5 ? d + 4 : d + 1.5) * u).toFixed(2));
      g.querySelector('.dot').style.strokeWidth = (1.2 * u).toFixed(2);
      g.querySelector('.ring').style.strokeWidth = (1.5 * u).toFixed(2);
      var ct = g.querySelector('.cnt'); if (ct) { ct.style.fontSize = (d * 1.5 * u).toFixed(2) + 'px'; ct.style.display = d > 4.5 ? '' : 'none'; ct.setAttribute('y', (d * 0.52 * u).toFixed(2)); }
    });
  }
  function mapTarget() {
    if (!mapZoomed || !mapList.length) return [0, 0, MAP.w, MAP.h];
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    mapList.forEach(function (e) { var p = mapPos(e); if (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } });
    if (x0 > x1) return [0, 0, MAP.w, MAP.h];
    var w = Math.max(x1 - x0 + 150, 260), h = w * MAP.h / MAP.w;
    if (h < y1 - y0 + 90) { h = y1 - y0 + 90; w = h * MAP.w / MAP.h; }
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    var x = Math.min(Math.max(cx - w / 2, 0), MAP.w - w), y = Math.min(Math.max(cy - h / 2, 0), MAP.h - h);
    return [x, y, w, h];
  }
  function mapAnimate(to) {
    cancelAnimationFrame(mapAnim);
    var from = mapVB || [0, 0, MAP.w, MAP.h], t0 = null, dur = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = dur ? Math.min((ts - t0) / dur, 1) : 1, q = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      mapSetVB(from[0] + (to[0] - from[0]) * q, from[1] + (to[1] - from[1]) * q, from[2] + (to[2] - from[2]) * q, from[3] + (to[3] - from[3]) * q);
      if (p < 1) mapAnim = requestAnimationFrame(step);
    }
    mapAnim = requestAnimationFrame(step);
  }
  function mapSelect(id, scroll) {
    mapSel = id;
    var ev = null;
    mapList.forEach(function (e) { if (e.id === id) ev = e; });
    Array.prototype.forEach.call(document.querySelectorAll('.ce.sel'), function (n) { n.classList.remove('sel'); });
    Array.prototype.forEach.call(document.querySelectorAll('#calmap .mk.sel, #calmap .cn.sel'), function (n) { n.classList.remove('sel'); });
    var info = document.getElementById('mapinfo'); if (!info) return;
    info.innerHTML = '';
    if (!ev) { info.appendChild(calEl('p', 'mi-hint', T('mapHint'))); return; }
    var li = document.getElementById('ev-' + ev.id); if (li) { li.classList.add('sel'); if (scroll) li.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); }
    var g = document.querySelector('#calmap .mk[data-evs*="|' + ev.id + '|"]'); if (g) g.classList.add('sel');
    var cn = MAP.paths[mapCountry(ev)]; if (cn) cn.classList.add('sel');
    var a = calDate(ev.start), b = calDate(ev.end);
    info.appendChild(calEl('div', 'ce-tags')).appendChild(calEl('span', 'ce-t c-' + ev.cat, T(CAL_CAT[ev.cat])));
    if (ev.eric) info.firstChild.appendChild(calEl('span', 'ce-t ce-me', T('calMe')));
    info.appendChild(calEl('h3', '', evName(ev)));
    info.appendChild(calEl('p', '', (ev.city ? evCity(ev) + ' · ' : '') + calRange(a, b)));
    var go = calEl('a', 'btn btn-sm', T('mapGo')); go.href = ev.url; go.target = '_blank'; go.rel = 'noopener';
    go.setAttribute('aria-label', T('mapGo') + ': ' + evName(ev));
    info.appendChild(go);
  }
  function renderMap(list) {
    mapList = list;
    var box = document.getElementById('calmapbox'); if (!box) return;
    if (!MAP) {
      if (!mapReq) {
        mapReq = true;
        fetch('assets/worldmap.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
          MAP = j; MAP.paths = {};
          var svg = svgEl('svg', { viewBox: '0 0 ' + j.w + ' ' + j.h, role: 'group', 'aria-label': tr('Weltkarte der Turniere') });
          var gc = svgEl('g', {});
          j.c.forEach(function (c) { var p = svgEl('path', { d: c.d, 'class': 'cn' }); p.setAttribute('data-n', c.n); MAP.paths[c.n] = p; gc.appendChild(p); });
          svg.appendChild(gc); svg.appendChild(svgEl('g', { id: 'mapmk' }));
          document.getElementById('calmap').appendChild(svg);
          mapVB = [0, 0, j.w, j.h];
          renderMap(mapList);
        }).catch(function () { box.hidden = true; });
      }
      return;
    }
    if (!list.length) { box.hidden = true; return; }
    box.hidden = false;
    Object.keys(MAP.paths).forEach(function (n) { MAP.paths[n].classList.remove('has', 'sel'); });
    var gm = document.getElementById('mapmk'); gm.innerHTML = '';
    var byCountry = {};
    list.forEach(function (e) { var c = mapCountry(e); if (MAP.paths[c]) { MAP.paths[c].classList.add('has'); (byCountry[c] = byCountry[c] || []).push(e); } });
    Object.keys(byCountry).forEach(function (c) {
      var p = MAP.paths[c];
      p.onclick = function () {
        var arr = byCountry[c], i = 0;
        arr.forEach(function (e, n) { if (e.id === mapSel) i = (n + 1) % arr.length; });
        mapSelect(arr[i].id, true);
      };
    });
    var groups = [];
    list.forEach(function (e) {
      var pos = mapPos(e); if (!pos) return;
      var hit = null;
      groups.forEach(function (g) { if (!hit && g.c === mapCountry(e) && Math.hypot(g.x - pos[0], g.y - pos[1]) < 7) hit = g; });
      if (hit) { hit.evs.push(e); hit.x = (hit.x * (hit.evs.length - 1) + pos[0]) / hit.evs.length; hit.y = (hit.y * (hit.evs.length - 1) + pos[1]) / hit.evs.length; }
      else groups.push({ x: pos[0], y: pos[1], evs: [e], c: mapCountry(e) });
    });
    groups.forEach(function (gr) {
      var ids = gr.evs.map(function (e) { return e.id; }), me = gr.evs.some(function (e) { return e.eric; });
      var label = gr.evs.map(function (e) { return evName(e) + ', ' + evCity(e); }).join('; ');
      var g = svgEl('g', { 'class': 'mk' + (me ? ' me' : ''), tabindex: '0', role: 'link', 'data-ev': ids[0], 'data-evs': '|' + ids.join('|') + '|', 'aria-label': label });
      g.setAttribute('transform', 'translate(' + gr.x.toFixed(1) + ' ' + gr.y.toFixed(1) + ')');
      g.appendChild(svgEl('circle', { 'class': 'hit', cx: 0, cy: 0 }));
      g.appendChild(svgEl('circle', { 'class': 'ring', cx: 0, cy: 0 }));
      g.appendChild(svgEl('circle', { 'class': 'dot', cx: 0, cy: 0 }));
      if (ids.length > 1) { var tx = svgEl('text', { 'class': 'cnt', x: 0, y: 0 }); tx.textContent = ids.length; g.appendChild(tx); }
      function pick() { var i = ids.indexOf(mapSel); mapSelect(ids[(i + 1) % ids.length], true); }
      g.addEventListener('click', pick);
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
      gm.appendChild(g);
    });
    var zb = document.getElementById('mapzoom');
    zb.textContent = mapZoomed ? T('mapWorld') : T('mapZoom'); zb.setAttribute('aria-pressed', mapZoomed ? 'true' : 'false');
    var tg = mapTarget(); mapSetVB(tg[0], tg[1], tg[2], tg[3]);
    var still = list.some(function (e) { return e.id === mapSel; });
    mapSelect(still ? mapSel : null, false);
    Array.prototype.forEach.call(document.querySelectorAll('#cal .ce'), function (li) {
      var id = +li.getAttribute('data-ev');
      li.addEventListener('mouseenter', function () { var g = document.querySelector('#calmap .mk[data-evs*="|' + id + '|"]'); if (g) g.classList.add('sel'); });
      li.addEventListener('mouseleave', function () { var g = document.querySelector('#calmap .mk[data-evs*="|' + id + '|"]'); if (g && !(mapSel != null && g.getAttribute('data-evs').indexOf('|' + mapSel + '|') >= 0)) g.classList.remove('sel'); });
    });
  }
  (function () {
    var zb = document.getElementById('mapzoom');
    if (zb) zb.addEventListener('click', function () {
      mapZoomed = !mapZoomed; zb.textContent = mapZoomed ? T('mapWorld') : T('mapZoom'); zb.setAttribute('aria-pressed', mapZoomed ? 'true' : 'false');
      if (MAP) mapAnimate(mapTarget());
    });
    window.addEventListener('resize', function () { if (MAP && mapVB) mapSetVB(mapVB[0], mapVB[1], mapVB[2], mapVB[3]); });
  })();

  /* Livestream (Dezember 2026): Premier League und WM 2027 zeigt Eurovision Sport gratis, sonst der WKF-YouTube-Kanal.
     Schweizer Turniere (src skf/sportdata) haben keinen Stream. */
  var LIVE_YT = 'https://www.youtube.com/user/WKFKarateWorldChamps/streams', LIVE_EV = 'https://eurovisionsport.com/';
  function liveUrl(e) { if (!e || e.src) return null; return (e.cat === 'premier-league' || e.cat === 'wm') ? LIVE_EV : LIVE_YT; }
  function isoToday() { var t = new Date(); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
  function nextEric() { var d = isoToday(), best = null; (CAL || []).forEach(function (e) { if (e.eric && e.end >= d && (!best || e.start < best.start)) best = e; }); return best; }
  /* Countdown bis zum ersten Turniertag (00:00 Uhr, weil der Kalender keine Startzeiten kennt): im Startbild (#herocd) und
     auf der Karte «Nächster Start» (#nextup). Nach dem letzten Turniertag springt er von selbst zum nächsten Turnier. */
  var cdTimer = 0, cdDay = '';
  function cdEl(target) {
    var w = calEl('div', 'cd'); w.setAttribute('role', 'timer'); w.setAttribute('aria-live', 'off'); w.setAttribute('data-cd', target.getTime());
    for (var i = 0; i < 4; i++) { var u = calEl('span', 'cd-u'); u.appendChild(calEl('b')); u.appendChild(document.createTextNode(' ')); u.appendChild(calEl('small')); w.appendChild(u); }
    cdFill(w);
    return w;
  }
  function cdFill(w) {
    var target = new Date(+w.getAttribute('data-cd')), now = new Date();
    /* Ganze Kalendertage zählen, damit die Zeitumstellung keine Stunde verschiebt */
    var days = Math.round((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5) - 1;
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), s = Math.max(0, Math.ceil((next - now) / 1000));
    if (s >= 86400) { s -= 86400; days++; }
    var v = [Math.max(0, days), Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60], l = [days === 1 ? 'cdDay' : 'cdDays', 'cdH', 'cdM', 'cdS'];
    Array.prototype.forEach.call(w.children, function (u, i) {
      u.firstChild.textContent = i ? ('0' + v[i]).slice(-2) : v[i];
      u.lastChild.textContent = T(l[i]);
    });
  }
  function cdTick() {
    if (cdDay !== isoToday()) { renderCal(); return; }
    Array.prototype.forEach.call(document.querySelectorAll('[data-cd]'), cdFill);
  }
  function renderHeroCd() {
    var box = document.getElementById('herocd'); if (!box) return;
    var e = nextEric();
    box.hidden = !e && (!!CAL || calFail);
    if (!e) return;
    var now = e.start <= isoToday(), k = calEl('span', 'hcd-k');
    box.innerHTML = '';
    if (now) k.appendChild(calEl('i', 'live-dot'));
    k.appendChild(document.createTextNode(T(now ? 'nuNow' : 'nuSoon')));
    box.appendChild(k);
    if (!now) box.appendChild(cdEl(calDate(e.start)));
    box.appendChild(calEl('span', 'hcd-n', evName(e)));
    box.classList.add('on');
  }
  function renderNextUp() {
    cdDay = isoToday();
    renderHeroCd();
    if (!cdTimer && document.getElementById('nextup')) cdTimer = setInterval(cdTick, 1000);
    var box = document.getElementById('nextup'); if (!box) return;
    box.innerHTML = '';
    var e = nextEric();
    if (!e) { box.appendChild(calEl('div', 'fc-k', T('nuSoon'))); box.appendChild(calEl('h3', '', T('nuNone'))); return; }
    var a = calDate(e.start), b = calDate(e.end), now = e.start <= isoToday();
    var k = calEl('div', 'fc-k'); if (now) k.appendChild(calEl('i', 'live-dot')); k.appendChild(document.createTextNode(T(now ? 'nuNow' : 'nuSoon'))); box.appendChild(k);
    box.appendChild(now ? calEl('div', 'fc-cd', 'LIVE') : cdEl(a));
    box.appendChild(calEl('h3', '', evName(e)));
    box.appendChild(calEl('p', '', (e.city ? evCity(e) + ' · ' : '') + calRange(a, b)));
    var bt = calEl('div', 'fc-btns');
    var go = calEl('a', 'btn btn-sm', T('nuInfo')); go.href = e.url; go.target = '_blank'; go.rel = 'noopener'; bt.appendChild(go);
    var lv = liveUrl(e);
    if (lv) { var l = calEl('a', 'btn btn-sm btn-o', T(now ? 'liveNow' : 'liveBtn')); l.href = lv; l.target = '_blank'; l.rel = 'noopener'; bt.appendChild(l); }
    box.appendChild(bt);
    box.appendChild(calEl('p', 'fc-note', T('nuTab')));
  }

  function renderCal() {
    renderNextUp();
    var boxes = Array.prototype.slice.call(document.querySelectorAll('#cal, #calnext'));
    if (!boxes.length) return;
    var t = new Date(), today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    boxes.forEach(function (box) {
      box.innerHTML = '';
      if (calFail) { box.appendChild(calEl('p', 'cal-note', T('calFail'))); return; }
      if (!CAL) return;
      var limit = +box.getAttribute('data-limit') || 0, grouped = !limit;
      var list = CAL.filter(function (e) { return calDate(e.end) >= today && (calFilter === 'all' || e.cat === calFilter || !grouped); });
      if (box.hasAttribute('data-skip-next')) { var nx = nextEric(); if (nx) list = list.filter(function (e) { return e.id !== nx.id; }); }
      if (limit) list = list.slice(0, limit);
      if (!list.length) { box.appendChild(calEl('p', 'cal-note', T('calEmpty'))); if (box.id === 'cal') renderMap(list); return; }
      var ul = calEl('ul', 'cal-list'), lastKey = '';
      list.forEach(function (e) {
        var a = calDate(e.start), b = calDate(e.end);
        if (grouped) {
          var key = a.getFullYear() + '-' + a.getMonth();
          if (key !== lastKey) { lastKey = key; ul.appendChild(calEl('li', 'cal-mh', a.toLocaleDateString(CAL_LOC[lang], { month: 'long', year: 'numeric' }))); }
        }
        var li = calEl('li', 'ce' + (e.eric ? ' me' : ''));
        li.id = 'ev-' + e.id; li.setAttribute('data-ev', e.id);
        var d = calEl('div', 'ce-d');
        d.appendChild(calEl('b', '', a.getTime() === b.getTime() ? String(a.getDate()) : a.getDate() + '–' + b.getDate()));
        d.appendChild(calEl('span', '', calMon(a, 'short') + (a.getMonth() !== b.getMonth() ? '–' + calMon(b, 'short') : '')));
        var m = calEl('div', 'ce-m');
        var tags = calEl('div', 'ce-tags');
        tags.appendChild(calEl('span', 'ce-t c-' + e.cat, T(CAL_CAT[e.cat])));
        if (e.eric) tags.appendChild(calEl('span', 'ce-t ce-me', T('calMe')));
        m.appendChild(tags);
        m.appendChild(calEl('h3', '', evName(e)));
        m.appendChild(calEl('p', '', (e.city ? evCity(e) + ' · ' : '') + calRange(a, b)));
        var lvu = e.eric && liveUrl(e);
        if (lvu) { var lnow = e.start <= isoToday(), lv = calEl('a', 'ce-live' + (lnow ? ' now' : '')); lv.href = lvu; lv.target = '_blank'; lv.rel = 'noopener'; lv.appendChild(calEl('i')); lv.appendChild(document.createTextNode(T(lnow ? 'liveNow' : 'liveBtn'))); m.appendChild(lv); }
        /* Ganze Karte ist der Link (unsichtbare Fläche über der Karte), sichtbar nur ein dezenter Pfeil */
        var go = calEl('a', 'ce-link');
        go.href = e.url; go.target = '_blank'; go.rel = 'noopener';
        go.setAttribute('aria-label', T(e.src === 'skf' ? 'calInfoSkf' : e.src === 'sportdata' ? 'calInfoOther' : 'calInfo') + ': ' + evName(e));
        go.innerHTML = '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg>';
        li.appendChild(d); li.appendChild(m); li.appendChild(go);
        ul.appendChild(li);
      });
      box.appendChild(ul);
      if (box.id === 'cal') renderMap(list);
    });
  }
  (function () {
    var chips = document.getElementById('calchips');
    if (chips) chips.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-f]'); if (!b) return;
      calFilter = b.getAttribute('data-f');
      Array.prototype.forEach.call(chips.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      renderCal();
    });
    if (!document.getElementById('cal') && !document.getElementById('calnext') && !document.getElementById('nextup')) return;
    var day = new Date().toISOString().slice(0, 10);
    fetch('assets/calendar.json?d=' + day).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { CAL = j.events || []; renderCal(); })
      .catch(function () { calFail = true; renderCal(); });
  })();

  /* Laufband «Breaking News» (Daten: assets/news.json; {rank} aus ranking.json, {next} aus calendar.json) */
  var NW = { de: ['Breaking News', 'Neuigkeiten', 'Laufband schliessen', 'Jetzt am Start: ', 'bis', 'Du bist auf dem neusten Stand. Neue Meldungen erscheinen hier.'], en: ['Breaking News', 'News', 'Close news ticker', 'Competing now: ', 'until', 'You’re all caught up. New updates will appear here.'], fr: ['Dernière minute', 'Actualités', 'Fermer le bandeau', 'En compétition en ce moment : ', 'jusqu’au', 'Tu es à jour. Les nouvelles infos apparaîtront ici.'] };
  var news = { el: null, data: null, rank: null, next: null };
  function newsNext(evs) {
    var today = new Date().toISOString().slice(0, 10), best = null;
    (evs || []).forEach(function (e) { if (e.eric && e.end >= today && (!best || e.start < best.start)) best = e; });
    return best;
  }
  function newsNextText() {
    var e = news.next; if (!e) return '';
    var loc = CAL_LOC[lang], a = calDate(e.start), b = calDate(e.end), today = new Date().toISOString().slice(0, 10);
    var city = String(e.city || '').split(',')[0].trim(), nm = evName(e);
    var name = nm + (city && e.name.indexOf(city) < 0 ? ' (' + evCity({ city: city + ',x' }).split(',')[0] + ')' : '');
    if (e.start <= today) return '\u0000' + name + ', ' + NW[lang][4] + ' ' + b.toLocaleDateString(loc, { day: 'numeric', month: 'long' });
    var same = a.getMonth() === b.getMonth();
    var d1 = a.toLocaleDateString(loc, same ? { day: 'numeric' } : { day: 'numeric', month: 'long' });
    var d2 = b.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
    return name + ', ' + (e.start === e.end ? d2 : d1 + (lang === 'de' ? '' : ' ') + '–' + (lang === 'de' ? '' : ' ') + d2);
  }
  /* Startseite «Das ist neu.» (Karten) und «Neu»-Punkte im Menü, beides aus assets/news.json */
  var NB = { de: ['Neu', 'Ansehen'], en: ['New', 'View'], fr: ['Nouveau', 'Voir'] };
  function newsFresh(it, days) { var age = (new Date() - new Date(it.date + 'T00:00:00')) / 864e5; return age <= days && age >= -1; }
  function newsStrip(t) { return String(t).replace(/^(Neu|New|Nouveau)\s*:\s*/i, ''); }
  /* Gelesene Meldungen (pro Besucher im Browser gemerkt): angeklickte Meldungen verschwinden aus Laufband,
     «Das ist neu.» und Menü-Punkt. Automatische Meldungen ({next}, {rank}) kommen zurück, sobald sich Turnier oder Rang ändert. */
  function newsKey(it) { return it.date + '|' + (it.de || '').slice(0, 60); }
  function newsAuto(it) { return /\{(next|rank)\}/.test(it.de || ''); }
  var newsRead = {};
  try { newsRead = JSON.parse(localStorage.getItem('newsRead') || '{}') || {}; } catch (e) { newsRead = {}; }
  function newsIsRead(it) { return !newsAuto(it) && !!newsRead[newsKey(it)]; }
  function newsMarkRead(key) {
    if (!key) return;
    newsRead[key] = 1;
    try { localStorage.setItem('newsRead', JSON.stringify(newsRead)); } catch (e) {}
    setTimeout(renderNews, 0);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-nk]');
    if (a) newsMarkRead(a.getAttribute('data-nk'));
  });
  function renderNewsExtras() {
    var d = news.data; if (!d) return;
    var all = (d.items || []).filter(function (it) { return newsFresh(it, d.max_tage || 120) && !newsIsRead(it); });
    /* Karten */
    var box = document.getElementById('newscards');
    if (box) {
      var lim = +box.getAttribute('data-limit') || 3, cards = all.filter(function (it) { return it.img && it.link; }).slice(0, lim);
      box.innerHTML = '';
      cards.forEach(function (it) {
        var a = document.createElement('a'); a.className = 'nc'; a.href = it.link; a.setAttribute('data-nk', newsKey(it));
        var im = document.createElement('img'); im.src = it.img; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
        var body = document.createElement('div'); body.className = 'nc-b';
        var meta = document.createElement('div'); meta.className = 'nc-m';
        if (it.breaking && newsFresh(it, d.neu_tage || 14)) { var tg = document.createElement('span'); tg.className = 'nc-new'; tg.textContent = NB[lang][0]; meta.appendChild(tg); }
        var dt = document.createElement('span'); dt.textContent = calDate(it.date).toLocaleDateString(CAL_LOC[lang], { day: 'numeric', month: 'long', year: 'numeric' }); meta.appendChild(dt);
        var h = document.createElement('h3'); h.textContent = newsStrip(it[lang] || it.de);
        var go = document.createElement('span'); go.className = 'btn btn-sm'; go.textContent = NB[lang][1];
        body.appendChild(meta); body.appendChild(h); body.appendChild(go);
        a.appendChild(im); a.appendChild(body); box.appendChild(a);
      });
      var sec = box.closest('section'); if (sec) sec.hidden = !cards.length;
    }
    /* «Neu»-Punkte im Menü und in der Fusszeile */
    var pages = {};
    all.forEach(function (it) { if (it.breaking && it.link && newsFresh(it, d.neu_tage || 14)) pages[it.link.split('#')[0]] = true; });
    document.querySelectorAll('.nav-links a[href], .xt[href]').forEach(function (a) {
      var pg = a.getAttribute('href').split('#')[0], old = a.querySelector('.nb');
      if (old) old.remove();
      if (pages[pg]) { var b = document.createElement('span'); b.className = 'nb'; b.textContent = NB[lang][0]; a.appendChild(b); a.classList.add('has-new'); }
      else a.classList.remove('has-new');
    });
    var mb = document.getElementById('menubtn'); if (mb) mb.classList.toggle('has-new', Object.keys(pages).length > 0);
  }
  function renderNews() {
    renderNewsExtras();
    if (!news.el || !news.data) return;
    var today = new Date(), max = news.data.max_tage || 120, items = [];
    (news.data.items || []).forEach(function (it) {
      var age = (today - new Date(it.date + 'T00:00:00')) / 864e5;
      if (age > max || age < -1 || newsIsRead(it)) return;
      var k = newsAuto(it) ? '' : newsKey(it);
      var txt = it[lang] || it.de || '';
      if (txt.indexOf('{rank}') >= 0) { if (!news.rank) return; txt = txt.replace('{rank}', news.rank); k = 'auto-rank|' + news.rank; }
      if (txt.indexOf('{next}') >= 0) {
        var n = newsNextText(); if (!n) return;
        k = 'auto-next|' + news.next.id + '|' + (n.charAt(0) === '\u0000' ? 'now' : 'soon');
        if (n.charAt(0) === '\u0000') { txt = NW[lang][3] + n.slice(1); } else txt = txt.replace('{next}', n);
      }
      if (k && newsRead[k]) return;
      items.push({ t: txt, l: it.link, b: !!it.breaking, k: k });
    });
    var track = news.el.querySelector('.nt-track');
    track.innerHTML = '';
    news.el.querySelector('.nt-badge span').textContent = NW[lang][0];
    news.el.setAttribute('aria-label', NW[lang][1]);
    if (!items.length) {
      /* Alles angeklickt: Band bleibt sichtbar, steht still und sagt das */
      var done = document.createElement('div'); done.className = 'nt-group'; done.innerHTML = '<span class="nt-item nt-ok"></span>';
      done.firstChild.textContent = NW[lang][5];
      track.appendChild(done); track.classList.add('nt-done'); news.el.hidden = false; return;
    }
    track.classList.remove('nt-done');
    function group(hide) {
      var g = document.createElement('div'); g.className = 'nt-group';
      if (hide) g.setAttribute('aria-hidden', 'true');
      items.forEach(function (it) {
        var a = document.createElement(it.l ? 'a' : 'span'); a.className = 'nt-item' + (it.b ? ' hot' : '');
        if (it.l) { a.href = it.l; if (hide) a.tabIndex = -1; if (it.k) a.setAttribute('data-nk', it.k); }
        a.textContent = it.t;
        g.appendChild(a);
      });
      return g;
    }
    track.appendChild(group(false)); track.appendChild(group(true));
    news.el.hidden = false;
    var w = track.firstChild.getBoundingClientRect().width;
    track.style.setProperty('--nt-dur', Math.max(18, w / 70).toFixed(1) + 's');
  }
  (function () {
    var nav = document.querySelector('nav.top');
    if (!nav) return;
    var el = document.createElement('div');
    el.className = 'newsticker'; el.hidden = true; el.setAttribute('role', 'region');
    el.innerHTML = '<div class="nt-badge"><i></i><span>Breaking News</span></div><div class="nt-view"><div class="nt-track"></div></div>';
    var day = new Date().toISOString().slice(0, 10);
    function get(u) { return fetch(u + '?d=' + day, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    Promise.all([
      get('assets/news.json'),
      get('assets/ranking.json').catch(function () { return null; }),
      get('assets/calendar.json').catch(function () { return null; })
    ]).then(function (r) {
      if (!r[0] || r[0].aktiv === false) return;
      news.data = r[0];
      if (r[0].laufband !== false) { nav.appendChild(el); news.el = el; }
      if (r[1] && r[1].rank) news.rank = r[1].rank;
      if (r[2]) news.next = newsNext(r[2].events);
      renderNews();
    }).catch(function () {});
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(renderNews, 200); });
  })();

  /* SKF-Bilanz auf erfolge.html (Daten: assets/skf.json, täglich von karate.ch abgeglichen) */
  var SK = {
    de: { g: 'Gold', s: 'Silber', b: 'Bronze', st: 'Starts', since: 'Nationalkader seit {y}', lvl: 'Kaderstufe {v}', card: 'Swiss Olympic Card {v}', all: 'Alle Resultate anzeigen', less: 'Weniger anzeigen', src: 'Quelle: Swiss Karate Federation (karate.ch), täglich abgeglichen', pl: 'Platz' },
    en: { g: 'Gold', s: 'Silver', b: 'Bronze', st: 'Events', since: 'National team since {y}', lvl: 'Squad level: {v}', card: 'Swiss Olympic Card {v}', all: 'Show all results', less: 'Show fewer', src: 'Source: Swiss Karate Federation (karate.ch), synced daily', pl: 'Place' },
    fr: { g: 'Or', s: 'Argent', b: 'Bronze', st: 'Participations', since: 'Équipe nationale depuis {y}', lvl: 'Niveau de cadre : {v}', card: 'Swiss Olympic Card {v}', all: 'Voir tous les résultats', less: 'Voir moins', src: 'Source : Swiss Karate Federation (karate.ch), mise à jour chaque jour', pl: 'Place' }
  };
  var skf = { box: document.getElementById('skf'), data: null, open: false, n: 8 };
  function skfCat(c) {
    var m = String(c).match(/-\s*(\d+)/), u = /U21/i.test(c) ? 'U21 ' : '';
    return m ? 'Kumite ' + u + '−' + m[1] + ' kg' : c;
  }
  function renderSkf() {
    if (!skf.box || !skf.data) return;
    var d = skf.data, t = SK[lang], md = d.medals || {}, f = d.facts || {};
    var mbox = document.getElementById('skf-medals');
    mbox.innerHTML = '';
    [['g', md.gold, 'gold'], ['s', md.silver, 'silver'], ['b', md.bronze, 'bronze'], ['st', md.starts, 'start']].forEach(function (x) {
      var el = document.createElement('div'); el.className = 'skf-m skf-' + x[2];
      el.innerHTML = '<i aria-hidden="true"></i><b></b><span></span>';
      el.querySelector('b').textContent = x[1] || 0; el.querySelector('span').textContent = t[x[0]];
      mbox.appendChild(el);
    });
    var facts = [];
    var yrs = (d.history || []).map(function (h) { return h.year; });
    if (yrs.length) facts.push(t.since.replace('{y}', Math.min.apply(null, yrs)));
    if (f['Kaderstufe']) facts.push(t.lvl.replace('{v}', f['Kaderstufe']));
    if (f['Swiss Olympic Card']) facts.push(t.card.replace('{v}', String(f['Swiss Olympic Card']).split('-').pop().trim()));
    if (d.dan) facts.push(d.dan.replace(/,\s*SKU$/, ''));
    var fbox = document.getElementById('skf-facts'); fbox.innerHTML = '';
    facts.forEach(function (x) { var s = document.createElement('span'); s.textContent = x; fbox.appendChild(s); });
    var list = document.getElementById('skf-list'); list.innerHTML = '';
    var rs = d.results || [];
    rs.slice(0, skf.open ? rs.length : skf.n).forEach(function (r) {
      var li = document.createElement('li'); li.className = 'skf-r' + (r.place && r.place <= 3 ? ' p' + r.place : '');
      var pl = document.createElement('span'); pl.className = 'skf-pl'; pl.textContent = r.place ? r.place + '.' : '–'; pl.setAttribute('aria-label', t.pl + ' ' + (r.place || ''));
      var mid = document.createElement('span'); mid.className = 'skf-t';
      var nm = document.createElement('b'); nm.textContent = r.tournament;
      var ct = document.createElement('small'); ct.textContent = skfCat(r.category);
      mid.appendChild(nm); mid.appendChild(ct);
      var dt = document.createElement('span'); dt.className = 'skf-d';
      dt.textContent = calDate(r.date).toLocaleDateString(CAL_LOC[lang], { day: 'numeric', month: 'short', year: 'numeric' });
      li.appendChild(pl); li.appendChild(mid); li.appendChild(dt); list.appendChild(li);
    });
    var btn = document.getElementById('skf-all');
    btn.hidden = rs.length <= skf.n;
    btn.textContent = skf.open ? t.less : t.all;
    btn.setAttribute('aria-expanded', skf.open ? 'true' : 'false');
    document.getElementById('skf-src').textContent = t.src;
    skf.box.hidden = false;
  }
  if (skf.box) {
    document.getElementById('skf-all').addEventListener('click', function () { skf.open = !skf.open; renderSkf(); });
    fetch('assets/skf.json?d=' + new Date().toISOString().slice(0, 10), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { if (j && j.results && j.results.length) { skf.data = j; renderSkf(); } })
      .catch(function () {});
  }

  /* Instagram auf der Startseite (Daten: assets/instagram.json, täglich über Behold geholt) */
  var igGrid = document.getElementById('ig-grid');
  if (igGrid) {
    fetch('assets/instagram.json?d=' + new Date().toISOString().slice(0, 10), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var ps = (d && d.posts) || []; if (!ps.length) return;
        ps.slice(0, 6).forEach(function (p) {
          var a = document.createElement('a'); a.className = 'ig'; a.href = p.permalink; a.target = '_blank'; a.rel = 'noopener';
          var im = document.createElement('img'); im.src = p.img; im.alt = p.caption ? p.caption.slice(0, 120) : 'Instagram'; im.loading = 'lazy'; im.decoding = 'async';
          a.appendChild(im);
          if (p.type === 'VIDEO' || p.type === 'CAROUSEL_ALBUM') {
            var ic = document.createElement('span'); ic.className = 'ig-ic'; ic.setAttribute('aria-hidden', 'true');
            ic.innerHTML = p.type === 'VIDEO' ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="7" width="13" height="13" rx="2.5"/><path d="M4 16V6.5A2.5 2.5 0 0 1 6.5 4H16"/></svg>';
            a.appendChild(ic);
          }
          if (p.caption) { var c = document.createElement('span'); c.className = 'ig-cap'; c.textContent = p.caption; a.appendChild(c); }
          igGrid.appendChild(a);
        });
        document.getElementById('instagram').hidden = false;
      }).catch(function () {});
  }

  /* Reels im Bereich «Film» (Daten: assets/instagram.json → reels, neue Reels kommen automatisch über Behold).
     Ohne Daten bleiben die Reels stehen, die im HTML stehen. */
  var reelBox = document.querySelector('#film .reels'), reelData = null;
  function renderReels() {
    if (!reelBox || !reelData) return;
    var play = '<span class="reel-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>';
    reelBox.innerHTML = '';
    reelData.forEach(function (r) {
      var a = document.createElement('a'); a.className = 'reel'; a.href = r.permalink; a.target = '_blank'; a.rel = 'noopener';
      var im = document.createElement('img'); im.src = r.img; im.width = 416; im.height = 742; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
      a.appendChild(im); a.insertAdjacentHTML('beforeend', play);
      var k = document.createElement('span'); k.className = 'reel-k';
      var dt = new Date((r.date || '') + 'T12:00:00');
      k.textContent = isNaN(dt) ? '' : dt.toLocaleDateString(CAL_LOC[lang], { month: 'long', year: 'numeric' });
      var h = document.createElement('span'); h.className = 'reel-h';
      h.textContent = (r.title && (r.title[lang] || r.title.de)) || r.caption || 'Instagram';
      a.appendChild(k); a.appendChild(h); reelBox.appendChild(a);
    });
  }
  if (reelBox) {
    fetch('assets/instagram.json?d=' + new Date().toISOString().slice(0, 10), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { if (d && d.reels && d.reels.length >= 3) { reelData = d.reels.slice(0, 6); renderReels(); } })
      .catch(function () {});
  }

  /* Sprache wechseln */
  var metaDesc = document.querySelector('meta[name="description"]');
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang button'));
  function setLang(l, remember) {
    if (LANGS.indexOf(l) < 0) l = 'de';
    lang = l;
    document.documentElement.lang = l;
    i18nText.forEach(function (n) { n[0].innerHTML = tr(n[1]); });
    i18nAttr.forEach(function (n) { n[0].setAttribute(n[1], tr(n[2]).replace(/<[^>]+>/g, '')); });
    renderStatement(UI.statement[l]);
    onScroll();
    if (curPanel && galsub) galsub.innerHTML = curPanel.getAttribute('data-sub');
    if (lb && !lb.hidden) show(cur);
    refreshJoin();
    renderRank();
    if (gw.slides.length) Array.prototype.forEach.call(gw.dots.children, function (d, n) { d.setAttribute('aria-label', T('gwDot').replace('{n}', n + 1)); });
    renderCal();
    renderNews();
    renderSkf();
    renderReels();
    if (metaDesc) metaDesc.setAttribute('content', T('desc'));
    var pg = document.body.getAttribute('data-page');
    document.title = (pg ? tr(pg) + ' · ' : '') + 'Eric Timmer';
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false'); });
    if (remember) {
      try { localStorage.setItem('lang', l); } catch (e) {}
      try { history.replaceState(null, '', (l === 'de' ? location.pathname : '?lang=' + l) + location.hash); } catch (e) {}
    }
  }
  langBtns.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  /* Menü auf dem Handy */
  var navTop = document.querySelector('nav.top'), menuBtn = document.getElementById('menubtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = !navTop.classList.contains('open');
      navTop.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { navTop.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); });
    });
  }

  var start = null;
  try { start = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (LANGS.indexOf(start) >= 0) { try { localStorage.setItem('lang', start); } catch (e) {} }
  if (LANGS.indexOf(start) < 0) { try { start = localStorage.getItem('lang'); } catch (e) { start = null; } }
  if (LANGS.indexOf(start) < 0) {
    start = 'de';
    var nav = navigator.languages || [navigator.language || 'de'];
    for (var i = 0; i < nav.length; i++) {
      var c = String(nav[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(c) >= 0) { start = c; break; }
    }
  }
  if (start !== 'de') setLang(start, false);
})();

/* Menü nimmt beim Scrollen die Farbe des Bereichs darunter an */
(function () {
  var nav = document.querySelector('nav.top');
  if (!nav) return;
  var bands = [].slice.call(document.querySelectorAll('.hero-full, .band.dark, .band.contact'));
  if (!bands.length) return;
  var tone = '', ticking = false;
  function update() {
    ticking = false;
    var half = window.innerWidth < 735 ? 40 : 60, y = 26, t = '';
    for (var i = 0; i < bands.length; i++) {
      var r = bands[i].getBoundingClientRect();
      var hf = bands[i].classList.contains('hero-full');
      if (r.top + (hf ? 0 : half) <= y && r.bottom - half > y) { t = hf ? 'hero' : bands[i].classList.contains('contact') ? 'red' : 'dark'; break; }
    }
    if (t !== tone) { tone = t; if (t) nav.setAttribute('data-tone', t); else nav.removeAttribute('data-tone'); }
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  window.addEventListener('load', req);
  update();
})();

/* Zeitstrahl auf der Erfolge-Seite: Jahr anfahren oder antippen, dann zeigt sich, was passiert ist */
(function () {
  var tl = document.getElementById('tl'), sc = document.getElementById('tlscroll');
  if (!tl || !sc) return;
  var tabs = [].slice.call(tl.querySelectorAll('.tl-y')), older = document.getElementById('tlold'), newer = document.getElementById('tlnew');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  tl.classList.add('on');
  function panel(t) { return document.getElementById(t.getAttribute('aria-controls')); }
  function select(t, center, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.classList.toggle('on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
      var p = panel(x); if (p) p.classList.toggle('sel', on);
    });
    if (center) sc.scrollTo({ left: t.offsetLeft - sc.clientWidth / 2 + t.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    if (focus) t.focus({ preventScroll: true });
  }
  function edges() {
    var max = sc.scrollWidth - sc.clientWidth;
    if (older) older.disabled = sc.scrollLeft <= 2;
    if (newer) newer.disabled = sc.scrollLeft >= max - 2;
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t, true, false); });
    t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') select(t, false, false); });
    t.addEventListener('keydown', function (e) {
      var j = i;
      if (e.key === 'ArrowLeft') j = Math.max(0, i - 1);
      else if (e.key === 'ArrowRight') j = Math.min(tabs.length - 1, i + 1);
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      else return;
      e.preventDefault(); select(tabs[j], true, true);
    });
  });
  function step(dir) { sc.scrollBy({ left: dir * sc.clientWidth * 0.6, behavior: reduce ? 'auto' : 'smooth' }); }
  if (older) older.addEventListener('click', function () { step(-1); });
  if (newer) newer.addEventListener('click', function () { step(1); });
  sc.addEventListener('scroll', edges, { passive: true });
  window.addEventListener('resize', function () { edges(); });
  function toEnd() { sc.scrollLeft = sc.scrollWidth; edges(); }
  select(tabs[tabs.length - 1], false, false);
  toEnd(); window.addEventListener('load', toEnd);
})();

/* Eröffnungs-Animation der Startseite neu abspielen: bei Zurück-Navigation (Seite aus dem Cache)
   und wenn die Seite in einem Hintergrund-Tab geladen wurde (dann erst beim ersten Anschauen). */
(function () {
  var h = document.documentElement;
  if (!document.querySelector('.hero-split')) return;
  function play() { h.classList.remove('intro'); void h.offsetWidth; h.classList.add('intro'); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) play(); });
  if (document.visibilityState === 'hidden') {
    document.addEventListener('visibilitychange', function once() {
      if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', once); play(); }
    });
  }
})();

/* Nach dem Intro die Klasse «intro» entfernen, damit der Browser die Animations-Ebenen freigibt
   (Endzustand = Normalzustand, es springt also nichts). */
(function () {
  var h = document.documentElement, tmr;
  function arm() { clearTimeout(tmr); tmr = setTimeout(function () { if (document.visibilityState === 'visible') h.classList.remove('intro'); else arm(); }, 4500); }
  if (h.classList.contains('intro')) arm();
  new MutationObserver(function () { if (h.classList.contains('intro')) arm(); }).observe(h, { attributes: true, attributeFilter: ['class'] });
})();

/* Jurt-Stil (02.11.2026): Hero-Foto liegt unter der Menüleiste (Höhe inkl. Laufband → --hdr),
   Zahlen-Kacheln auf der Startseite zählen hoch (Werte aus ranking.json und skf.json) */
(function () {
  var nav = document.querySelector('nav.top'), hero = document.querySelector('.hero-full');
  if (nav && hero) {
    var setH = function () { document.documentElement.style.setProperty('--hdr', nav.offsetHeight + 'px'); };
    setH();
    if (window.ResizeObserver) new ResizeObserver(setH).observe(nav); else window.addEventListener('resize', setH);
  }
  var cnts = [].slice.call(document.querySelectorAll('.cnt[data-k]'));
  if (!cnts.length) return;
  var day = new Date().toISOString().slice(0, 10);
  var vals = { years: new Date().getFullYear() - 2009 };
  function j(u) { return fetch(u + '?d=' + day, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function run(el) {
    var to = +el.getAttribute('data-to') || +el.textContent || 0;
    if (reduce) { el.textContent = to; return; }
    var t0 = null, dur = 1600;
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(step); }
    el.textContent = '0'; requestAnimationFrame(step);
  }
  Promise.all([j('assets/ranking.json'), j('assets/skf.json')]).then(function (r) {
    if (r[0]) { vals.rank = r[0].rank; vals.bouts = r[0].bouts; }
    if (r[1] && r[1].medals) vals.gold = r[1].medals.gold;
    cnts.forEach(function (el) { var v = vals[el.getAttribute('data-k')]; if (v != null) { el.setAttribute('data-to', v); el.textContent = v; } });
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: .6 });
    cnts.forEach(function (el) { io.observe(el); });
  });
})();

/* Partner-Band auf der Startseite: Logos verdoppeln, damit das Band ohne Sprung endlos läuft */
(function () {
  var view = document.querySelector('.pl-view'), group = view && view.querySelector('.pl-group');
  if (!group || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  function start() {
    [].forEach.call(group.querySelectorAll('img'), function (i) { i.loading = 'eager'; });
    var copy = group.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    [].forEach.call(copy.querySelectorAll('a'), function (a) { a.tabIndex = -1; });
    group.parentNode.appendChild(copy);
    view.classList.add('run');
    /* Nach Maus- oder Fingerklick Fokus lösen, damit das Band bei der Rückkehr weiterläuft */
    view.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && e.detail) a.blur(); });
  }
  if (!('IntersectionObserver' in window)) { start(); return; }
  var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); } }, { rootMargin: '600px 0px' });
  io.observe(view);
})();
