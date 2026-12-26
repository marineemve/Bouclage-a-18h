// Bibliothèque. Groupe : [type n/a, idée du groupe, synonymes acceptés au clavier, mots]
// Mot : [mot, nuance, situation à qualifier, exemple de titre, 1 = revient souvent dans les corrigés des manuels]
const GRP=[
['n','Un droit naît ou est admis','admission,instauration,creation,proclamation',[
 ['reconnaissance','On admet ce qui existait déjà.','Le juge admet enfin que ce lien mérite une existence juridique.','La reconnaissance du lien entre l\'homme et l\'animal'],
 ['consécration','On élève au plus haut niveau, solennellement.','Le principe entre dans la Constitution.','La consécration constitutionnelle de la dignité'],
 ['affirmation','On proclame avec force un principe.','Le texte proclame haut et fort l\'indépendance du juge.','L\'affirmation du principe d\'indépendance']]],
['n','On met à l\'abri','preservation,defense,securisation',[
 ['protection','On défend une personne ou une chose contre un danger.','Des règles mettent l\'enfant à l\'abri du danger.','La protection des personnes vulnérables',1],
 ['garantie','On assure qu\'un droit sera respecté.','L\'avocat est présent pour assurer le respect des droits.','Les garanties offertes à la personne poursuivie'],
 ['sauvegarde','On préserve ce qui risque de disparaître.','Il faut empêcher la disparition de ce patrimoine menacé.','La sauvegarde de l\'ordre public']]],
['n','On fixe des règles','reglementation,surveillance,cadre,regulation',[
 ['encadrement','On autorise, mais avec des conditions.','La pratique est permise, à certaines conditions.','L\'encadrement du recours aux drones',1],
 ['régulation','Une autorité ajuste un secteur au fil du temps.','Une autorité surveille le marché et ajuste ses règles.','La régulation des plateformes'],
 ['contrôle','On vérifie que la règle est respectée.','Le juge vérifie que la mesure respecte la loi.','Le contrôle juridictionnel des mesures d\'urgence',1]]],
['n','Un droit recule','reduction,ingerence,entrave',[
 ['restriction','On réduit l\'exercice d\'un droit, volontairement.','Les prélèvements d\'eau sont réduits par arrêté.','La restriction des prélèvements',1],
 ['limitation','On fixe une borne à ne pas dépasser.','La durée de la mesure reçoit un plafond.','La limitation de la durée de la rétention'],
 ['atteinte','Un droit est touché ou blessé.','La vidéo diffusée blesse l\'intimité de l\'actrice.','Les atteintes à la vie privée',1]]],
['n','On punit','punition,penalisation,condamnation,peine',[
 ['répression','L\'ensemble de la politique pénale contre un comportement.','Le droit pénal se mobilise contre les trafiquants.','La répression du trafic de stupéfiants'],
 ['sanction','La conséquence, pénale ou non, d\'un manquement.','La plateforme fautive reçoit une amende du régulateur.','La sanction des manquements des plateformes',1],
 ['incrimination','La loi transforme un fait en infraction.','Le Parlement crée une nouvelle infraction.','L\'incrimination des hypertrucages']]],
['n','On agit avant le dommage','precaution,vigilance,evitement',[
 ['prévention','On évite un risque connu.','On agit avant que l\'accident connu ne se produise.','La prévention des violences conjugales',1],
 ['précaution','On se protège d\'un risque encore incertain.','La science hésite, mais on préfère déjà s\'abstenir.','La précaution face aux risques incertains'],
 ['anticipation','On organise à l\'avance une situation future.','La personne prévoit aujourd\'hui sa future protection.','L\'anticipation de la perte d\'autonomie']]],
['n','On corrige le dommage','compensation,dedommagement,retablissement',[
 ['réparation','On efface ou compense le dommage, sous toute forme.','La victime doit être remise dans son état antérieur.','La réparation des dommages causés par l\'IA'],
 ['indemnisation','On répare avec de l\'argent.','La victime reçoit une somme d\'argent.','L\'indemnisation des victimes'],
 ['restitution','On rend la chose elle-même.','Le musée rend l\'œuvre à son pays d\'origine.','La restitution des biens culturels']]],
['n','Le champ s\'ouvre','elargissement,ouverture,liberalisation,flexibilisation',[
 ['extension','La règle s\'applique à plus de cas.','La protection couvre désormais aussi les chambres d\'hôtel.','L\'extension de la notion de domicile'],
 ['assouplissement','La règle devient moins stricte.','Les conditions pour changer de nom deviennent plus faciles.','L\'assouplissement du changement de nom'],
 ['généralisation','Une exception ou un essai devient la règle pour tous.','L\'expérience locale s\'applique maintenant dans tout le pays.','La généralisation de l\'expérimentation']]],
['n','La règle se durcit','intensification,aggravation,accroissement,consolidation',[
 ['renforcement','On rend plus fort ou plus efficace.','Les enquêteurs reçoivent des pouvoirs supplémentaires.','Le renforcement des pouvoirs d\'enquête'],
 ['durcissement','On rend plus sévère.','Les peines encourues deviennent plus sévères.','Le durcissement des peines encourues']]],
['n','On fait tenir ensemble deux intérêts','equilibre,mise en balance,harmonisation,compatibilite',[
 ['conciliation','On fait coexister deux intérêts opposés.','Le juge pèse la liberté d\'expression et la vie privée.','La conciliation de l\'anonymat et du procès équitable'],
 ['articulation','On organise les rapports entre deux règles.','Deux règlements s\'appliquent : il faut savoir lequel suit l\'autre.','L\'articulation du RGPD et du règlement sur l\'IA',1]]],
['n','La règle passe dans la réalité','execution,realisation,concretisation,deploiement',[
 ['mise en œuvre','Les moyens concrets qui font vivre la règle.','La loi est votée ; il faut des décrets, des agents, un budget.','La mise en œuvre de la réforme des tutelles',1],
 ['application','La règle est utilisée dans des cas précis.','Le tribunal utilise l\'article dans une affaire précise.','L\'application du droit commun de la responsabilité',1],
 ['effectivité','Le droit existe vraiment dans la vie des gens.','Le droit existe sur le papier : est-il vécu en réalité ?','L\'effectivité du droit au logement']]],
['n','Quelque chose manque','defaillance,faiblesse,deficit,manque,absence,vide',[
 ['insuffisance','Il y a quelque chose, mais pas assez.','Des contrôles existent, mais trop peu.','L\'insuffisance des moyens de contrôle',1],
 ['lacune','Il y a un trou dans la règle.','Aucun texte ne prévoit cette situation.','Les lacunes de la protection de l\'animal'],
 ['carence','Celui qui devait agir n\'a rien fait.','L\'administration devait agir et n\'a rien fait.','La carence de l\'administration']]],
['n','On n\'est pas d\'accord','critique,discussion,opposition,debat',[
 ['contestation','On s\'oppose, parfois devant un juge.','Les riverains attaquent le projet.','La contestation des honoraires de l\'avocat',1],
 ['remise en cause','Ce qui semblait acquis vacille.','Un principe ancien vacille soudain.','La remise en cause du permis à vie'],
 ['controverse','La doctrine ou l\'opinion se divise.','Les auteurs se divisent en deux camps.','La controverse relative à la personnalité des robots']]],
['n','Le droit change','transformation,mutation,reforme,actualisation',[
 ['évolution','Un changement dans le temps, sans jugement.','En trente ans, la jurisprudence s\'est déplacée peu à peu.','L\'évolution de la jurisprudence relative au domicile',1],
 ['adaptation','On ajuste l\'ancien à une situation nouvelle.','Une vieille règle est ajustée aux logiciels.','L\'adaptation de la responsabilité aux logiciels'],
 ['modernisation','On remet à neuf un dispositif vieilli.','Un texte vieilli reçoit un grand coup de neuf.','La modernisation du régime des produits défectueux']]],
['n','Un phénomène grandit','accroissement,augmentation,progression,expansion,hausse',[
 ['développement','Un phénomène grandit, avec le temps.','La pratique gagne régulièrement du terrain.','Le développement de la justice en ligne',1],
 ['essor','Un départ vif et plutôt favorable.','L\'activité, née hier, décolle d\'un coup.','L\'essor des influenceurs'],
 ['multiplication','Le nombre de cas augmente.','Les plaintes sont de plus en plus nombreuses.','La multiplication des hypertrucages']]],
['n','Une règle ne joue pas','exemption,dispense,mise a l\'ecart',[
 ['exception','La règle prévoit elle-même un cas à part.','La règle réserve elle-même un cas à part.','Les exceptions au principe de gratuité',1],
 ['dérogation','On autorise à s\'écarter de la règle.','Le préfet autorise à s\'écarter de la règle habituelle.','Les dérogations admises en cas d\'urgence',1],
 ['exclusion','On met dehors : la règle ne s\'applique pas.','Le fraudeur n\'a pas droit au dispositif.','L\'exclusion des usagers de mauvaise foi']]],
['n','Une règle disparaît','annulation,retrait,disparition',[
 ['abrogation','Un texte est supprimé pour l\'avenir.','Le nouveau texte supprime l\'ancien pour l\'avenir.','L\'abrogation du délit'],
 ['suppression','Un dispositif disparaît, quel que soit le moyen.','Le guichet et son formulaire n\'existent plus.','La suppression du guichet physique'],
 ['abandon','Le juge ou l\'autorité renonce à une position.','La Cour renonce à sa solution d\'hier.','L\'abandon du critère de spécialité']]],

['a','Il le faut','indispensable,imperatif,requis,souhaitable,utile,legitime',[
 ['nécessaire','On ne peut pas s\'en passer.','Sans cette mesure, l\'objectif ne peut être atteint.','Un encadrement nécessaire',1],
 ['justifié','Une raison valable l\'explique.','Une raison d\'intérêt général explique la différence de traitement.','Une différence de traitement justifiée',1],
 ['attendu','Les acteurs l\'espéraient depuis longtemps.','Les professionnels espéraient ce texte depuis des années.','Une réforme attendue']]],
['a','Il a des bornes','borne,circonscrit,modere,modeste',[
 ['limité','Une borne existe, visible.','Le droit existe, mais s\'arrête à une borne.','Une protection limitée',1],
 ['relatif','Cela dépend des cas : ce n\'est pas absolu.','Le principe n\'est pas absolu : il cède parfois.','Une autonomie relative'],
 ['restreint','Le champ est étroit.','Seule une poignée de personnes peut en profiter.','Un champ d\'application restreint']]],
['a','Il ne suffit pas','partiel,imparfait,inacheve,deficient,defaillant,faible',[
 ['insuffisant','Présent, mais pas assez.','Il y a des agents, mais pas assez.','Des moyens de contrôle insuffisants',1],
 ['lacunaire','Il y a des trous.','Le texte oublie plusieurs situations.','Une protection lacunaire'],
 ['incomplet','Il manque un morceau pour finir.','Le dispositif attend encore son dernier décret.','Un dispositif incomplet']]],
['a','Il gagne en force','consolide,intensifie,elargi,accentue,augmente',[
 ['renforcé','Rendu plus solide par une décision.','Un nouveau texte ajoute des garanties.','Une protection renforcée',1],
 ['étendu','Couvre un champ plus large.','La règle couvre désormais aussi les entreprises.','Une notion étendue aux locaux professionnels'],
 ['accru','Augmenté en quantité.','Les pouvoirs du maire ont augmenté.','Des pouvoirs accrus']]],
['a','Il avance dans le temps','graduel,continu,evolutif,constant',[
 ['progressif','Par étapes.','La loi avance par étapes, année après année.','Une reconnaissance progressive'],
 ['croissant','De plus en plus.','Le nombre d\'affaires monte chaque année.','Un contentieux croissant'],
 ['récent','C\'est tout nouveau.','Le texte vient d\'entrer en vigueur.','Une prise en compte récente']]],
['a','On n\'est pas d\'accord','critique,debattu,dispute,remis en cause',[
 ['contesté','Des voix s\'y opposent.','Des associations demandent son retrait.','Une réforme contestée',1],
 ['discuté','On en débat, sans rejet net.','La doctrine en débat calmement.','Une efficacité discutée'],
 ['controversé','Deux camps nets s\'affrontent.','Deux camps s\'affrontent avec vigueur.','Un critère controversé']]],
['a','On ne sait pas bien','flou,indetermine,ambigu,equivoque,indefini',[
 ['incertain','L\'issue ou la portée n\'est pas connue.','Personne ne sait encore quel effet aura le texte.','Une portée incertaine'],
 ['imprécis','La définition est floue.','Le critère peut se comprendre de trois façons.','Une notion aux contours imprécis'],
 ['variable','Le contenu change selon les cas.','La durée change selon les tribunaux.','Une appréciation variable']]],
['a','Il fonctionne vraiment','concret,reel,efficace,operationnel',[
 ['effectif','Réel, pas seulement écrit.','L\'agent vérifie vraiment le résultat.','Un contrôle effectif'],
 ['concret','Tourné vers les faits.','Le juge regarde la situation précise de la personne.','Une appréciation concrète de l\'urgence']]],
['a','Oui, mais sous conditions','soumis a conditions,soumise a conditions,soumis,reglemente,controle,cadre',[
 ['encadré','Permis dans un cadre.','La pratique est permise dans un cadre précis.','Un usage encadré'],
 ['conditionné','Joue seulement si une exigence est remplie.','L\'aide n\'est versée que si une plainte est déposée.','Une aide conditionnée'],
 ['subordonné','Dépend de l\'accord ou de l\'intérêt d\'un autre.','Rien ne se fait sans l\'accord préalable du juge.','Une mesure subordonnée à l\'autorisation du juge']]],
['a','C\'est un cas à part','particulier,special,specifique,rare',[
 ['exceptionnel','Rare, réservé à des cas graves.','La mesure ne sert que dans des cas rarissimes.','Un recours exceptionnel'],
 ['dérogatoire','S\'écarte du droit commun.','Ce régime s\'écarte du droit commun.','Un régime dérogatoire'],
 ['résiduel','Ce qui reste quand tout le reste est exclu.','Il ne reste que quelques hypothèses.','Une compétence résiduelle']]],
['a','Il y en a de toutes sortes','varie,multiple,disparate,pluriel,polysemique',[
 ['divers','Plusieurs sortes.','On en rencontre de plusieurs sortes.','Des formes diverses de vulnérabilité'],
 ['hétérogène','Les éléments ne se ressemblent pas.','Les éléments réunis ne se ressemblent pas.','Une jurisprudence hétérogène'],
 ['dispersé','Éparpillé dans plusieurs textes.','Les règles sont éparpillées dans six codes.','Des règles dispersées']]],
['a','Il est bien dosé','adapte,raisonnable,modere,adequat',[
 ['proportionné','Pas plus que ce que le but exige.','La mesure ne va pas plus loin que son but.','Une restriction proportionnée'],
 ['équilibré','Aucun intérêt n\'écrase l\'autre.','Aucun des deux intérêts n\'écrase l\'autre.','Une solution équilibrée']]],
['a','Le droit l\'admet','admis,proclame,etabli,protege,institue',[
 ['consacré','Admis au plus haut niveau.','Le principe figure désormais dans la Constitution.','Un principe consacré',1],
 ['reconnu','Admis par le droit.','Les juges admettent maintenant ce droit.','Un droit à l\'erreur reconnu',1],
 ['garanti','Assorti d\'une protection réelle.','Un recours assure le respect de cette liberté.','Une liberté garantie',1]]],
['a','Cela ne durera pas','transitoire,ephemere,momentane',[
 ['temporaire','Une fin est prévue.','La mesure s\'arrêtera dans six mois.','Des dérogations temporaires'],
 ['provisoire','En attendant une décision définitive.','La mesure tient jusqu\'au jugement final.','Une mesure provisoire'],
 ['expérimental','On teste avant de décider.','On teste le dispositif dans trois villes.','Un usage expérimental']]]
];
const MOTS=[];GRP.forEach((g,i)=>g[3].forEach(m=>MOTS.push({id:m[0],m:m[0],n:m[1],s:m[2],e:m[3],top:!!m[4],k:g[0],g:i})));
// Duo : [idée, sujet affiché, terme clé, qualifiant, titre modèle, pourquoi]
const DUO=[
['d1','Des textes protègent l\'animal, mais ils oublient la faune sauvage.','protection','lacunaire','La protection lacunaire de l\'animal','Oublier un cas, c\'est laisser un trou.'],
['d2','Une ville teste les caméras algorithmiques, avec une date de fin.','encadrement','temporaire','L\'encadrement temporaire des caméras algorithmiques','Permis sous conditions, pour un temps.'],
['d3','D\'année en année, les juges admettent un peu plus ce lien familial.','reconnaissance','progressif','La reconnaissance progressive du lien familial','Admettre, par étapes.'],
['d4','Des peines visent les hypertrucages, mais les auteurs sont rarement poursuivis.','répression','insuffisant','La répression insuffisante des hypertrucages','On punit, pas assez. « Ratée » serait ton avis.'],
['d5','L\'administration fait vivre la loi, mais la doctrine débat des moyens choisis.','mise en œuvre','discuté','La mise en œuvre discutée de la réforme','La loi est votée : c\'est son passage au concret qui fait débat.'],
['d6','La victime peut être dédommagée, mais jusqu\'à un plafond.','indemnisation','limité','L\'indemnisation limitée des victimes','De l\'argent, avec une borne.'],
['d7','Le juge fait coexister deux libertés sans en sacrifier aucune.','conciliation','équilibré','La conciliation équilibrée des libertés en présence','Deux intérêts, bien dosés.'],
['d8','Le changement de nom devient plus facile, si l\'on respecte des conditions.','assouplissement','encadré','L\'assouplissement encadré du changement de nom','Moins strict ne veut pas dire libre.'],
['d9','Les textes sur les drones sont éparpillés dans plusieurs codes et fixent chacun leurs conditions.','encadrement','dispersé','L\'encadrement dispersé du recours aux drones','Des conditions, éparpillées.'],
['d10','Pour ne pas arriver après le drame, tous les acteurs jugent l\'action indispensable.','prévention','nécessaire','La nécessaire prévention des violences','Agir avant, parce qu\'on ne peut s\'en passer.'],
['d11','On peut s\'écarter de la règle, dans des cas rarissimes.','dérogation','exceptionnel','Des dérogations exceptionnelles','S\'écarter, rarement.'],
['d12','Le juge vérifie la mesure, et cette vérification est bien réelle.','contrôle','effectif','Le contrôle effectif du juge','Vérifier, pour de vrai.'],
['d13','La Cour a changé de position hier. Personne n\'en mesure la portée.','évolution','incertain','Une évolution jurisprudentielle à la portée incertaine','Un changement, sans effet connu.'],
['d14','L\'intrusion dans la vie privée s\'explique par un intérêt général sérieux.','atteinte','justifié','L\'atteinte justifiée à la vie privée','Un droit est touché, une raison l\'explique. « Heureuse » serait ton avis.'],
['d15','La loi donne aux enquêteurs des moyens supplémentaires, que des associations dénoncent.','renforcement','contesté','Le renforcement contesté des pouvoirs d\'enquête','Plus de force, et des opposants.'],
['d16','Le principe entre dans la Constitution, tout récemment.','consécration','récent','La consécration récente du principe','Le plus haut niveau, depuis peu.']
];
// Avis personnel -> qualification : [id, mot subjectif dans un titre, bonne réponse, mauvaises, explication]
const AVI=[
['a1','Une loi scandaleuse',"Une loi contestée",[['Une loi honteuse','C\'est encore ton avis.'],['Une loi inacceptable','C\'est un jugement moral.']],'Le scandale est dans la bouche des opposants. « Contestée » le dit sans prendre parti.'],
['a2','Une réforme ratée','Une réforme à l\'effectivité limitée',[['Une réforme décevante','La déception est la tienne.'],['Une réforme catastrophique','Encore pire.']],'Remplace l\'échec par ce que les documents constatent : peu d\'effets.'],
['a3','Une heureuse décision','Une décision protectrice des victimes',[['Une excellente décision','Tu notes le juge.'],['Une décision bienvenue','Bienvenue pour qui ?']],'Dis ce que fait la décision, pas ce que tu en penses.'],
['a4','Une protection ridicule','Une protection insuffisante',[['Une protection dérisoire','« Dérisoire » se moque.'],['Une protection lamentable','Jugement de valeur.']],'Insuffisante : il y en a, pas assez. Il faut un document pour l\'appuyer.'],
['a5','Un juge trop sévère','Une appréciation stricte du juge',[['Un juge impitoyable','C\'est du roman.'],['Un juge excessif','C\'est ton opinion.']],'On qualifie l\'appréciation, jamais la personne.'],
['a6','Une technologie effrayante','Une technologie porteuse de risques',[['Une technologie inquiétante','C\'est ton émotion.'],['Une technologie monstrueuse','Même un auteur cité doit rester entre guillemets.']],'La peur est un sentiment, le risque est un constat.'],
['a7','Un vide juridique incroyable','L\'absence de texte spécifique',[['Un vide juridique aberrant','Adjectif d\'humeur.'],['Un oubli impardonnable du législateur','Tu fais la morale au législateur.']],'Constate l\'absence, sans t\'indigner.'],
['a8','Des peines absurdes','Des peines à la proportionnalité discutée',[['Des peines délirantes','Registre familier.'],['Des peines injustes','C\'est un jugement.']],'Traduis « absurde » par le vrai débat juridique : la proportionnalité.'],
['a9','Une avancée formidable','Une extension des droits de la personne',[['Une avancée remarquable','Tu applaudis.'],['Un progrès admirable','Tu applaudis encore.']],'« Avancée » et « progrès » jugent déjà. « Extension » décrit.'],
['a10','Une loi floue et bâclée','Une loi aux critères imprécis',[['Une loi mal écrite','Tu corriges la copie du législateur.'],['Une loi incompréhensible','Exagération.']],'Vise le point précis : ce sont les critères qui sont imprécis.']
];
