// Édition 9. FAU : [id, phrase, [index des mots fautifs] ou [], correction, règle]
const FAU=[
['1','La loi stipule que le bail est écrit.',[2],'dispose','Une loi dispose, un contrat stipule. C\'est la faute que tous les correcteurs repèrent.'],
['2','Les mesures adopté par le maire sont contestées (Doc. 3).',[2],'adoptées','Participe employé seul : il s\'accorde avec « les mesures ».'],
['3','Le juge a ordonner la remise en état des lieux.',[3],'ordonné','Remplace par « vendre » : il a vendu, pas il a vendre. Donc -é.'],
['4','Cette protection ne concernent que les salariés.',[3],'concerne','Le sujet est « cette protection », au singulier.'],
['5','La victime saisit le juge, qui statut en urgence.',[6],'statue','Le verbe statuer : il statue. Le statut est un nom.'],
['6','Le tribunal a rendu un arrêt favorable au locataire.',[5],'jugement','Un tribunal rend un jugement, une cour rend un arrêt.'],
['7','La Cour de Cassation confirme cette solution (Doc. 5).',[3],'cassation','Institution unique : majuscule au premier mot seulement. Cour de cassation, Conseil d\'État.'],
['8','Malgré que la règle soit claire, elle demeure mal appliquée.',[0,1],'Bien que','« Malgré » est suivi d\'un nom. Devant un verbe : bien que.'],
['9','Le salarié dispose du droit a la déconnexion.',[5],'à','Remplace par « avait » : cela ne marche pas, donc accent.'],
['10','Ces dispositions ont étés abrogées par la réforme.',[3],'été','« Été » ne change jamais. C\'est « abrogées » qui s\'accorde.'],
['11','Les associations ont obtenues une révision du texte.',[3],'obtenu','Avec avoir, pas d\'accord si le complément est placé après.'],
['12','La réforme impacte les petites entreprises (Doc. 8).',[2],'affecte','M. Poyet bannit « impacter ». Affecter, toucher ou concerner conviennent.'],
['13','L\'étendue de ces pouvoirs sont discutées par la doctrine.',[4,5],'est discutée','Le vrai sujet est « l\'étendue », pas « ces pouvoirs ».'],
['14','La saisie du juge suspend le délai.',[1],'saisine','On saisit un bien : la saisie. On saisit un juge : la saisine.'],
['15','Le débat devait apaiser les tensions, il les a aggravé.',[9],'aggravées','« Les » remplace « les tensions » et il est placé avant : accord.'],
['16','Quelque soit la décision du juge, un recours est possible.',[0,1],'Quelle que soit','Devant être : quel que, en deux mots, accordé avec le sujet.'],
['17','Les juges du fond apprécie librement la preuve.',[4],'apprécient','Le sujet est « les juges », malgré « du fond ».'],
['18','La protection accordée aux victimes demeure insuffisante (Doc. 2, 4).',[],'','Rien à corriger. Attention à ne pas voir des fautes partout.'],
['19','Les délais prévus par la loi sont rarement respectés (Doc. 6).',[],'','Rien à corriger : « prévus » et « respectés » vont bien avec « les délais ».'],
['20','La cour d\'appel de Lyon retient la responsabilité du bailleur (Doc. 7).',[],'','Rien à corriger. Il existe plusieurs cours d\'appel : pas de majuscule.']
];
// REG : [id, sujet, phrase trop longue, idées à garder (racines), modèle]
const REG=[
['1','Le logement','Il convient tout d\'abord de noter que, dans le cadre de cette réforme, le législateur a procédé à la mise en place d\'une interdiction qui concerne la location des logements qui sont insalubres.',[['interdi','prohib'],['locat','louer','loue'],['insalubr']],'La réforme interdit la location des logements insalubres.'],
['2','La santé au travail','Dans son arrêt en date du 3 mars, la Cour de cassation est venue rappeler le fait que l\'employeur se trouve dans l\'obligation d\'assurer la sécurité de ses salariés.',[['employeur'],['doit','oblig','tenu','devoir'],['securite','proteg','protec']],'L\'employeur doit assurer la sécurité de ses salariés.'],
['3','L\'accès aux soins','On peut constater que le nombre des personnes qui renoncent à se soigner est un nombre qui connaît une augmentation très importante depuis plusieurs années maintenant.',[['renon'],['soin','soign'],['augment','hausse','progress','croi','accro','multipli']],'Le renoncement aux soins augmente fortement.'],
['4','Le bruit','Selon l\'auteur de cet article, les maires ne disposent pas véritablement des moyens suffisants qui leur permettraient de faire respecter les règles qui sont relatives au bruit.',[['maire'],['moyen'],['bruit','sonore']],'Faute de moyens, les maires peinent à faire respecter les règles sur le bruit.'],
['5','La médiation','Par ailleurs, il est également important de souligner que la médiation est une méthode qui permet d\'aboutir à une diminution du nombre des procès.',[['mediation'],['redui','dimin','baiss','limit','moins'],['proces','contentieux','juge']],'La médiation réduit le nombre de procès.'],
['6','Le vote','Il existe à l\'heure actuelle un certain nombre de pays européens dans lesquels la pratique du droit de vote à partir de l\'âge de seize ans a été mise en place.',[['pays','etats'],['vot'],['seize','16']],'Plusieurs pays européens autorisent le vote à seize ans.']
];
// COP : [id, sujet, lignes [texte, défaut ou '', style t/s/'']]
const COP=[
['1','La vidéosurveillance',[
['De tout temps, les hommes ont voulu se surveiller.','Formule passe-partout, sans document'],
['La vidéosurveillance est l\'enregistrement d\'images dans un lieu ouvert au public (Doc. 1).',''],
['Utile autant que risquée (I), elle fait l\'objet d\'un encadrement (II).',''],
['I. Les enjeux de la vidéosurveillance','','t'],
['A. La vidéosurveillance aide la police','Verbe conjugué dans un titre','s'],
['Elle contribue à l\'identification des auteurs d\'infractions (Doc. 2, 5).',''],
['Le document 6 dit que les vols baissent.','Le document tient la vedette'],
['B. Les atteintes à la vie privée','','s'],
['Filmer les passants est quand même inadmissible (Doc. 7).','Ton avis'],
['II. L\'encadrement de la vidéosurveillance','','t'],
['A. Le contrôle préalable de l\'installation','','s'],
['L\'installation suppose une autorisation (Doc. 3, 4).',''],
['B. Divers','Titre vide : ce tas n\'a pas d\'idée','s'],
['Des sanctions sont prévues (Doc. 1, 2, 3, 4, 8, 9).','Six documents dans une parenthèse']]],
['2','L\'instruction en famille',[
['À six ans, certains enfants apprennent à lire chez eux (Doc. 2).',''],
['L\'instruction en famille est un enseignement donné hors d\'un établissement scolaire (Doc. 1).',''],
['Faut-il l\'interdire ?','Une question, au lieu d\'une tension'],
['Nous verrons ses motifs (I) puis ses règles (II).','Annonce scolaire, avec « nous »'],
['I. Les motifs de l\'instruction en famille','','t'],
['A. Les motifs liés à l\'enfant','','s'],
['La santé ou le handicap de l\'enfant explique certaines demandes (Doc. 3, 5).',''],
['B. Les convictions des parents et le contrôle de la mairie','Deux idées dans un titre','s'],
['II. L\'encadrement de l\'instruction en famille','','t'],
['A. L\'exigence d\'une autorisation','','s'],
['La loi stipule que les parents demandent une autorisation (Doc. 4).','Une loi dispose'],
['B. Le contrôle de l\'instruction','','s'],
['Un contrôle régulier est organisé (Doc. 6, 7).',''],
['Des sanctions sont prévues en cas de refus.','Aucun document cité']]],
['3','Le tatouage',[
['Un adolescent sur dix est tatoué (Doc. 3).',''],
['Le tatouage consiste à introduire de l\'encre sous la peau (Doc. 1).',''],
['Libre en principe, il présente pourtant des risques pour la santé.',''],
['Si chacun peut disposer de son corps (I), le tatouage est encadré (II).',''],
['I. Une liberté de se faire tatouer…','Titre à suite, coupé en deux','t'],
['A. La libre disposition du corps','','s'],
['B. L\'expression d\'une identité','','s'],
['Le tatouage exprime une histoire ou une appartenance (Doc. 4, 7).',''],
['II. …mais encadrée','Titre à suite, incompréhensible seul','t'],
['A. La protection de la santé','','s'],
['On pense que l\'hygiène est le plus important (Doc. 5).','« On pense » : première personne et avis'],
['Le tatoueur suit une formation et déclare son activité (Doc. 2, 6).',''],
['B. La protection des mineurs','','s'],
['L\'accord écrit des parents est éxigé (Doc. 8).','Orthographe : exigé, sans accent sur le premier e']]]
];
QCM.push(
['m1',9,'« Le contrat … que le loyer est payé le cinq du mois. »','stipule',[['dispose','C\'est pour la loi et le règlement.'],['prononce','C\'est pour le juge.']],'Le contrat stipule. La loi dispose. L\'arrêt énonce ou retient.'],
['m2',9,'« Le Conseil d\'État a rendu une… »','décision',[['ordonnance de renvoi','C\'est un acte du juge d\'instruction.'],['loi','C\'est l\'œuvre du Parlement.']],'Tribunal : jugement. Cour : arrêt. Conseil : décision. C\'est la règle donnée par M. Poyet ; « arrêt du Conseil d\'État » se rencontre aussi couramment.'],
['m3',9,'Comment appelle-t-on la personne jugée par le tribunal correctionnel ?','Le prévenu',[['L\'accusé','C\'est devant la cour d\'assises.'],['Le condamné','Pas encore : le tribunal n\'a rien décidé.']],'Prévenu : délit ou contravention. Accusé : crime.'],
['m4',9,'Le tribunal correctionnel déclare la personne non coupable. C\'est…','une relaxe',[['un acquittement','C\'est le mot de la cour d\'assises.'],['un non-lieu','Il intervient avant le procès, à la fin de l\'instruction.']],'Trois mots pour « libre », trois moments différents.'],
['m5',9,'« Le maire … un arrêté. »','prend',[['vote','Une assemblée vote.'],['rend','Une cour rend un arrêt. Attention : arrêt et arrêté.']],'Le maire prend un arrêté. Le Parlement adopte une loi. La cour rend un arrêt.'],
['m6',9,'« La victime … le tribunal. »','saisit',[['assigne','On assigne son adversaire, pas le tribunal.'],['interpelle','C\'est la police, ou le langage des journaux.']],'Saisir le tribunal : le nom correspondant est la saisine.'],
['m7',9,'Pour contester un arrêt devant la Cour de cassation, on forme un…','pourvoi',[['appel','L\'appel se fait devant la cour d\'appel.'],['procès','Trop vague, et le procès a déjà eu lieu.']],'La Cour casse l\'arrêt ou rejette le pourvoi.'],
['h1',9,'Tu arrives en bas de la page 4 et il te reste une idée. Que fais-tu ?','Je coupe ailleurs et je m\'arrête en bas de la page 4',[['Je déborde de cinq lignes sur la page 5, cela ne se verra pas','La Commission écrit que la limite « ne doit pas être dépassée ».'],['J\'écris dans la marge','Copie illisible : c\'est aussi sanctionné.']],'Une de tes fiches tolère un léger débord. Ne prends pas ce risque : une page par sous-partie, introduction comprise.'],
['h2',9,'Comment mets-tu tes titres en valeur ?','Je les souligne, avec la même encre que le texte',[['En rouge pour les grands titres, en vert pour les autres','M. Poyet demande une seule couleur.'],['Je ne fais rien, le numéro suffit','Le plan apparent est recommandé : il doit se voir.']],'Certaines de tes fiches soulignent aussi les numéros de documents, M. Poyet non. Les titres, eux, font l\'unanimité.'],
['h3',9,'Tu veux citer la CNIL. Comment l\'écris-tu la première fois ?','Commission nationale de l\'informatique et des libertés (CNIL)',[['CNIL, sans autre précision, parce que tout le monde connaît ce sigle','Ton lecteur est censé ne rien connaître au sujet.'],['La Commission','Laquelle ?']],'Le nom complet une fois, le sigle ensuite. Tu gagnes de la place sans perdre personne.'],
['h4',9,'Il te reste dix minutes. Par quoi commence ta relecture ?','Par les verbes : leur sujet et leur accord',[['Par la réécriture de l\'introduction','Ratures garanties, au pire moment.'],['Par le comptage des mots','La limite se compte en pages.']],'Le truc de Mme Candela : pointe chaque verbe et cherche son sujet. Tu attrapes la plupart des fautes.'],
['h5',9,'À quel temps écris-tu ?','Au présent, et au passé composé pour ce qui est antérieur',[['Au futur, pour annoncer les réformes et leurs effets attendus','M. Poyet exclut le futur et le conditionnel.'],['Au passé simple, c\'est plus élégant','Mme Candela le déconseille vivement.']],'Le présent est simple et neutre. Il évite les pièges de concordance.'],
['h6',9,'À la relecture, tu t\'aperçois qu\'un document manque. Que fais-tu ?','Je l\'ajoute là où il soutient vraiment l\'idée',[['J\'ajoute son numéro dans la dernière parenthèse','Référence artificielle : le manuel Dalloz dit que cela fait perdre en qualité.'],['J\'écris qu\'il n\'était pas utile','Tous les documents sont censés servir.']],'La vraie solution se joue avant : raye les numéros sur ton plan détaillé.']
);
const LEC9=[
['Pointe chaque verbe','Ne relis pas « en général » : ton œil glisse. Pose ton stylo sur chaque verbe, cherche son sujet, vérifie l\'accord. Puis passe au verbe suivant. C\'est mécanique, donc cela marche même quand tu es épuisée.','Un verbe, son sujet, son accord.',T6(320,110,'LES JUGES DU FOND APPRÉCIENT','#1b0d14',38)+'<path d="M130 136h150M440 136h130" stroke="#d90429" stroke-width="9"/><path d="M500 146q-150 70-295 4" fill="none" stroke="#1b0d14" stroke-width="6"/><path d="M222 138l-26 4 18 20z" fill="#1b0d14"/>'],
['Mets tes phrases au régime','« Il convient de noter que » : coupe. « Procéder à la mise en place d\'une interdiction » : interdire. « Selon l\'auteur de cet article » : coupe, le numéro suffit. Une idée, une phrase, vingt mots environ.','Si tu peux enlever un mot sans rien perdre, enlève-le.','<path d="M40 50h560v56H40z" fill="#fff"/><path d="M180 146h280v60H180z" fill="#ffe600"/>'+T6(320,88,'PROCÉDER À LA MISE EN PLACE D\'UNE INTERDICTION','#1b0d14',24)+'<path d="M320 110v22" stroke="#1b0d14" stroke-width="8"/><path d="M302 126h36l-18 18z" fill="#1b0d14"/>'+T6(320,188,'INTERDIRE','#1b0d14',36)],
['Les mots que le correcteur guette','La loi dispose, le contrat stipule. Le tribunal rend un jugement, la cour rend un arrêt, le maire prend un arrêté. On saisit un bien : saisie. On saisit un juge : saisine. Ces fautes-là crient « pas juriste ».','Loi : dispose. Contrat : stipule.','<g fill="#fff"><path d="M40 34h265v50H40zM40 96h265v50H40zM40 158h265v50H40z"/></g><g fill="#ffe600"><path d="M335 34h265v50H335zM335 96h265v50H335zM335 158h265v50H335z"/></g>'+T6(172,69,'LA LOI')+T6(172,131,'LE TRIBUNAL')+T6(172,193,'LE MAIRE')+T6(467,69,'DISPOSE')+T6(467,131,'REND UN JUGEMENT')+T6(467,193,'PREND UN ARRÊTÉ')],
['Tes dix dernières minutes','Dans cet ordre. Un : les verbes. Deux : les titres, sans verbe et soulignés. Trois : (I) et (II) dans l\'annonce. Quatre : tous les documents cités. Cinq : quatre pages, pas une ligne de plus. Ne réécris rien : corrige.','Verbes, titres, annonce, documents, pages.','<g fill="#fff"><path d="M40 70h104v104H40zM154 70h104v104H154zM268 70h104v104H268zM382 70h104v104H382zM496 70h104v104H496z"/></g>'+['1','2','3','4','5'].map((n,i)=>T6(92+i*114,142,n,'#d90429',56)).join('')+['VERBES','TITRES','(I) (II)','DOCS','4 PAGES'].map((n,i)=>T6(92+i*114,206,n,'#1b0d14',22)).join('')]
];
