// Unitats de cada curs i habilitats (generador + nivell) de cada unitat.
// Nivells: M = 5è, P = 6è, E = 1r ESO, F = 2n ESO.  Per a afegir una habilitat a una unitat, afig el seu id a la llista.
// «id|M» força un nivell per a eixa habilitat (p. ex. a 6è, o_comb|M perquè no isquen nombres negatius).
// El curs actual de cada xiquet es tria a «Curs actual (pare)» i es guarda a localStorage (repas-mates-v1 → curs).
// Les unitats amb número són les del curs; les altres (PC, CP) són extra. Quan un curs es fa servir com a «Avançat» o
// «Repàs del curs passat», només en surten les unitats amb número, amb l'id prefixat (A1, A2… / R1, R2…).
window.CURSOS={
 M:{curs:"5è de primària",u:[
  ['1','Els nombres naturals',['n_valor','n_llegir','n_descompon','n_antpost','n_ordenar','n_buit','n_serie','n_entre','n_arrod','n_romans','n_romans2','c_desenes','pr_compra','rv_estima','i_enunciat','pr_dades','z_temp']],
  ['2','La multiplicació i les potències',['o_distrib','o_factcomu','o_mult','o_multzeros','o_pot','o_comb','o_parentesis','o_estima','c_mental','pr_passos','te_comb','rv_operacio','rv_estima','x_combmc','x_potmc','pg_compra','i_enunciat','r_raona','es_problema']],
  ['3','La divisió. Múltiples i divisors',['o_div','n_multiples','n_divisors','c_mental','pr_repartir','pr_passos','vf_nat','fl_flaix','rv_operacio','s_multiples','pg_repartir','i_enunciat','r_raona']],
  ['4','Les figures geomètriques',['g_triangles','g_quadri','g_circ','g_rectes','g_simetria','g_translacio','vf_geo','g_simcompleta','g_traslada','g_eixos','g_regle','s_figures','m_figura','pr_geofig','g_moviment','g_concau','g_cardinal']],
  ['5','Les fraccions. Comparació',['f_llegir','f_lectura','f_unitat','f_comparar','f_ordenar','f_dun','pr_fraccio','vf_frac','f_pinta','f_ordtoca','nl_frac','pg_fraccio']],
  ['6','Les fraccions. Suma i resta',['f_divisio','f_equiv','f_mixt','f_suma','f_recta','pr_fraccio','te_frac','vf_frac','f_pinta','x_fsummc','s_fraceq']],
  ['7','Els nombres decimals',['d_valor','d_comparar','d_arrod','d_frac','p_percent','p_augment','vf_dec','d_recta','d_descompon','n_ordtoca','nl_dec','m_fdp','pg_percent','pr_dec']],
  ['8','Operacions amb nombres decimals',['d_suma','d_mult','d_div','d_parentesis','d_estima','c_mental','pr_compra','te_dec','vf_dec','fl_flaix','rv_taula','rv_oferta','x_decmc','pr_dec','i_pregunta','r_raona','di_canvi','es_sentit']],
  ['9','Les unitats de mesura',['m_unitat','m_conv','m_comparar','m_complexa','m_sup','pr_mesura','g_regle','m_adequada','m_ordmesures','x_unitmc','m_unitats','m_estima']],
  ['10','Àrees de figures planes',['a_perim','a_area','a_circ','a_compost','a_quad','pr_area','g_comptaarea','g_pintaarea','x_areamc','pr_geofig']],
  ['11','El sistema sexagesimal',['s_temps','s_angles','g_angletipus','g_angmesura','g_angfer','g_anglecalc','vf_geo','rv_horari','r_llegir','r_posar','r_durada','r_calendari','pr_angles']],
  ['12','Probabilitat i estadística',['e_possible','e_prob','e_freq','e_mitjana','e_grafic','g_coord','rv_grafic','e_moda','e_taulafreq','b_barres','pr_dades','e_pictograma','pb_espai','pb_arbre','pb_taula','pb_simula','e_poligon','e_histo','e_quingrafic','e_enquesta','e_engany']],
  ['PC','Pensament computacional i estratègies',['pc_robot','pc_algorisme','pc_ordena','pc_error','pc_nim','pc_blocs','es_problema','es_sentit']],
  ['CP','Proves de competència',['cp_excursio','cp_horari','cp_tarifa','cp_recepta','cp_planol','cp_grafic','rv_oferta','rv_taula']]]},
 P:{curs:"6è de primària",u:[
  ['1','Nombres naturals, potències i arrel quadrada',['n_valor','n_llegir','n_descompon','n_arrod','n_romans2','n_pot10','o_pot','z_pot01','x_potmc','te_pot','n_arrel','o_comb|M','o_parentesis|M','o_distrib','o_factcomu','o_estima','c_mental','x_combmc','vf_nat','pr_passos','rv_operacio','i_enunciat','r_raona']],
  ['2','Divisibilitat',['n_multiples','n_divisors','n_primers','n_factor','n_mcd','n_mcm','n_xifra','pr_mcmmcd','x_mcdmcm','s_multiples','s_primers','vf_divis','pr_repartir','fl_flaix']],
  ['3','Nombres enters',['z_temp','z_comparar','nl_enters','z_suma','pr_enters','x_entersmc','vf_enters','g_coord','fn_quadrant','s_enters']],
  ['4','Fraccions',['f_lectura','f_unitat','f_divisio','f_equiv','f_simpl','f_comparar','f_ordenar','f_ordtoca','f_mixt','f_dun','f_recta|M','nl_frac','f_pinta','s_fraceq','vf_frac','pr_fraccio','pg_fraccio']],
  ['5','Operacions amb fraccions',['f_suma','f_mult','x_fsummc','te_frac','f_dun','f_mixt','vf_frac','pr_fraccio','pg_fraccio']],
  ['6','Nombres decimals',['d_valor','d_descompon','d_comparar','d_arrod','d_frac','d_suma','d_mult','d_div','d_parentesis','d_estima','x_decmc','te_dec','vf_dec','nl_dec','d_recta','pr_dec','di_canvi']],
  ['7','Proporcionalitat i percentatges',['p_prop','p_directa','p_repart','p_percent','p_augment','m_fdp','x_percmc','pr_prop','pr_percent','pg_percent','pg_viatge','rv_oferta','g_escala']],
  ['8','Unitats de mesura',['m_adequada','m_conv','m_complexa','m_comparar','m_ordmesures','m_unitats','m_sup','v_unitats','x_unitmc','m_estima','s_temps','r_durada','pr_mesura']],
  ['9','Angles, polígons i moviments',['s_angles','g_angletipus','g_angmesura','g_angfer','g_anglecalc','g_triangles','g_quadri','g_regular','g_concau','g_circ','g_rectes','g_simetria','g_simcompleta','g_traslada','g_gir','g_moviment','g_semblant','g_mosaic','pr_angles','vf_geo','m_figura','s_figures']],
  ['10','Perímetres i àrees',['a_perim','a_area','a_circ','a_compost','a_quad','g_comptaarea','g_pintaarea','x_areamc','pr_area','pr_geofig','pr_roda']],
  ['11','Cossos geomètrics i volum',['c_elements','c_desenv','v_ortoedre','v_unitats','pr_volum']],
  ['12','Estadística i probabilitat',['e_freq','e_taulafreq','e_mitjana','e_moda','e_grafic','b_barres','e_histo','e_poligon','e_quingrafic','e_engany','e_enquesta','rv_grafic','pr_dades','e_possible','e_prob','pb_espai','pb_arbre','pb_taula','pb_simula','pb_recompte']],
  ['PC','Pensament computacional i estratègies',['pc_robot','pc_algorisme','pc_ordena','pc_error','pc_nim','pc_blocs','es_problema','es_sentit','t_figures']],
  ['CP','Proves de competència',['cp_excursio','cp_horari','cp_tarifa','cp_recepta','cp_planol','cp_grafic','rv_oferta','rv_taula']]]},
 E:{curs:"1r d'ESO",u:[
  ['1','Divisibilitat',['o_pot','n_multiples','n_divisors','n_primers','n_factor','n_mcd','n_mcm','n_xifra','pr_mcmmcd','z_pot01','vf_divis','te_pot','fl_flaix','x_mcdmcm','s_multiples','s_primers','x_potmc','r_raona']],
  ['2','Nombres enters',['z_comparar','z_suma','z_llevar','z_mult','z_pot','z_comb','z_claudators','pr_enters','vf_enters','te_comb','fl_flaix','n_ordtoca','x_entersmc','s_enters','nl_enters','r_raona']],
  ['3','Fraccions',['f_unitat','f_equiv','f_simpl','f_comparar','f_suma','f_mult','f_comb','f_parentesis','f_recta','f_dun','pr_fraccio','vf_frac','te_frac','rv_grafic','f_pinta','f_ordtoca','x_fsummc','s_fraceq','nl_frac','pg_fraccio']],
  ['4','Nombres decimals',['d_comparar','d_arrod','c_mental','d_suma','d_mult','d_div','d_frac','d_classif','vf_dec','te_dec','rv_taula','d_recta','n_ordtoca','x_decmc','nl_dec','m_fdp','pr_dec','m_error']],
  ['5','Àlgebra',['a_traduir','a_valor','a_monomis','a_sol','a_eq','pr_equacio','vf_alg','te_eq','x_eqmc','m_expr','t_terme','t_figures','pg_equacio','r_raona']],
  ['6','Proporcionalitat i percentatges',['p_prop','p_directa','p_repart','p_percent','p_augment','pr_percent','pr_prop','rv_oferta','x_percmc','pg_percent','pg_viatge']],
  ['7','Rectes i angles',['g_rectes','g_angletipus','s_angles','g_anglecalc','g_angfer','g_simetria','vf_geo','g_simcompleta','g_eixos','k_passos','k_mitja','pr_angles','g_gir','g_moviment','g_mosaic']],
  ['8','Triangles',['g_triangles','g_trexist','g_anglecalc','g_rectes','g_pitag','g_esrect','vf_geo','g_isosceles','g_notables','pr_pitag','k_triangle','k_passos','m_figura']],
  ['9','Quadrilàters i circumferència',['g_quadri','g_paral','g_regular','g_circ','g_anglecalc','a_circ','vf_geo','g_eixos','s_figures','pr_roda','pr_geofig','g_concau','g_mosaic']],
  ['10','Perímetres i àrees',['a_perim','a_area','a_circ','a_compost','pr_area','g_comptaarea','g_pintaarea','a_trapezi','x_areamc','pr_geofig','pr_roda']],
  ['11','Funcions',['g_coord','fn_quadrant','fn_taula','fn_grafica','p_directa','g_traslada','fn_expressio','fn_punt','pr_tarifa','t_terme']],
  ['12','Estadística i probabilitat',['e_variables','e_freq','e_grafic','e_mitjana','e_possible','e_prob','rv_grafic','e_moda','e_taulafreq','b_barres','pr_dades','e_histograma','pb_espai','pb_arbre','pb_taula','pb_simula','pb_recompte','e_poligon','e_acum','e_quingrafic','e_engany','e_enquesta']],
  ['PC','Pensament computacional i estratègies',['pc_robot','pc_algorisme','pc_ordena','pc_error','pc_nim','pc_blocs','es_problema','es_sentit']],
  ['CP','Proves de competència',['cp_excursio','cp_horari','cp_tarifa','cp_recepta','cp_planol','cp_grafic','rv_oferta','rv_taula']]]},
 F:{curs:"2n d'ESO",u:[
  ['1','Nombres enters i divisibilitat',['z_comb','z_claudators','z_llevar','z_pot','x_entersmc','n_factor','n_mcd','n_mcm','pr_mcmmcd','pr_enters','vf_enters','te_comb']],
  ['2','Fraccions i decimals',['f_comb','f_parentesis','x_fsummc','te_frac','d_classif','d_generatriu','n_irracional','d_arrod','m_error','pr_fraccio','pg_fraccio','pr_dec']],
  ['3','Potències i arrels. Notació científica',['z_pot','z_potneg','z_pot01','o_pot','x_potmc','te_pot','n_cientifica','n_arrel','vf_divis']],
  ['4','Proporcionalitat i percentatges',['p_prop','p_directa','p_inversa','p_repart','p_percent','p_augment','p_interes','pr_prop','pr_percent','x_percmc','pg_percent','pg_viatge','rv_oferta','g_escala']],
  ['5','Expressions algebraiques i polinomis',['a_traduir','a_valor','a_monomis','q_notables','m_expr','t_terme','t_figures','vf_alg']],
  ['6','Equacions de primer i segon grau',['a_sol','a_eq','te_eq','x_eqmc','q_eq2inc','q_eq2','pr_equacio','pg_equacio']],
  ['7','Sistemes d\'equacions',['q_sistema','q_sisgrafic','q_sistipus','pr_sistema','fn_punt','x_eqmc']],
  ['8','Funcions',['g_coord','fn_quadrant','fn_taula','fn_expressio','fn_grafica','fn_lineal','fn_punt','p_directa','pr_tarifa']],
  ['9','Teorema de Pitàgores i semblança',['g_pitag','g_esrect','pr_pitag','g_tales','g_semblant','g_escala','k_triangle','g_notables']],
  ['10','Cossos geomètrics: àrees i volums',['c_elements','c_desenv','v_superficie','v_volum','v_ortoedre','v_unitats','pr_volum','pr_roda','x_unitmc']],
  ['11','Estadística',['e_variables','e_freq','e_taulafreq','e_acum','e_mitjana','e_moda','e_grafic','e_histo','e_poligon','e_quingrafic','e_engany','e_enquesta','pr_dades','rv_grafic']],
  ['12','Probabilitat',['e_possible','e_prob','pb_espai','pb_arbre','pb_taula','pb_simula','pb_recompte']],
  ['PC','Pensament computacional i estratègies',['pc_robot','pc_algorisme','pc_ordena','pc_error','pc_nim','pc_blocs','es_problema','es_sentit']],
  ['CP','Proves de competència',['cp_excursio','cp_horari','cp_tarifa','cp_recepta','cp_planol','cp_grafic','rv_oferta','rv_taula']]]},
 G:{curs:"3r d'ESO",u:[
  ['1','Nombres racionals i irracionals',['f_comb','f_parentesis','x_fsummc','te_frac','d_classif','d_generatriu','n_irracional','n_interval','pr_fraccio','pg_fraccio']],
  ['2','Potències, radicals i notació científica',['z_potneg','z_pot01','x_potmc','te_pot','n_cientifica','r_radicals','m_error','d_arrod']],
  ['3','Polinomis',['a_monomis','a_valor','pol_suma','pol_prod','q_notables','pol_factor','pol_residu','m_expr']],
  ['4','Equacions de primer i segon grau',['a_sol','a_eq','te_eq','x_eqmc','q_eq2inc','q_eq2','pr_equacio','pg_equacio']],
  ['5','Sistemes d\'equacions',['q_sistema','q_sisgrafic','q_sistipus','pr_sistema']],
  ['6','Successions i progressions',['t_terme','t_figures','su_arit','su_geom']],
  ['7','Funcions i les seues gràfiques',['g_coord','fn_taula','fn_expressio','fn_grafica','fn_punt','pr_tarifa']],
  ['8','Funcions lineals i quadràtiques',['fn_lineal','fn_punt','fn_quad','p_directa','pr_tarifa']],
  ['9','Geometria del pla: Tales, Pitàgores i moviments',['g_tales','g_semblant','g_escala','g_pitag','g_esrect','pr_pitag','g_mov','g_simetria']],
  ['10','Cossos geomètrics i globus terraqüi',['c_elements','c_desenv','v_superficie','v_volum','g_cossos3','v_unitats','pr_volum','g_globus']],
  ['11','Estadística',['e_variables','e_taulafreq','e_acum','e_mitjana','e_disp','e_histo','e_poligon','e_quingrafic','e_engany','e_enquesta','pr_dades']],
  ['12','Probabilitat',['e_possible','e_prob','pb_espai','pb_arbre','pb_taula','pb_simula','pb_recompte']],
  ['PC','Pensament computacional i estratègies',['pc_robot','pc_algorisme','pc_ordena','pc_error','pc_nim','pc_blocs','es_problema','es_sentit']],
  ['CP','Proves de competència',['cp_excursio','cp_horari','cp_tarifa','cp_recepta','cp_planol','cp_grafic','rv_oferta','rv_taula']]]},
 H:{curs:"4t d'ESO (Matemàtiques B)",u:[
  ['1','Nombres reals',['n_irracional','d_generatriu','n_interval','r_radicals','n_cientifica','m_error','d_arrod']],
  ['2','Potències, radicals i logaritmes',['z_potneg','te_pot','x_potmc','r_radicals','log_calc']],
  ['3','Polinomis i factorització',['pol_suma','pol_prod','q_notables','pol_factor','pol_residu','a_valor']],
  ['4','Equacions',['q_eq2inc','q_eq2','eq_biq','a_eq','te_eq','pr_equacio','pg_equacio']],
  ['5','Inequacions i sistemes',['ineq_lin','n_interval','q_sistema','q_sistipus','pr_sistema']],
  ['6','Semblança i trigonometria',['g_tales','g_semblant','g_pitag','trig_rao','trig_res']],
  ['7','Geometria analítica',['ga_vector','ga_recta','g_mov','fn_lineal']],
  ['8','Funcions i les seues propietats',['fn_grafica','fn_lineal','fn_quad','fn_punt','fn_expressio']],
  ['9','Funcions exponencials i de proporcionalitat inversa',['fn_exp','p_inversa','su_geom','p_interes']],
  ['10','Estadística',['e_variables','e_mitjana','e_disp','e_histo','e_quingrafic','e_engany','pr_dades']],
  ['11','Combinatòria',['comb','pb_recompte','pb_arbre']],
  ['12','Probabilitat',['e_prob','pb_espai','pb_arbre','pb_taula','pb_cond','pb_simula']],
  ['PC','Pensament computacional i estratègies',['pc_robot','pc_algorisme','pc_ordena','pc_error','pc_nim','pc_blocs','es_problema','es_sentit']],
  ['CP','Proves de competència',['cp_excursio','cp_horari','cp_tarifa','cp_recepta','cp_planol','cp_grafic','rv_oferta','rv_taula']]]}
};
/* ordre dels cursos (de menor a major) i curs per defecte de cada xiquet (curs 2026-27) */
window.NIVELLS=['M','P','E','F','G','H'];
window.CURS_DEF={Marc:'M',Emma:'E'};
window.CURS_CURT={M:'5è',P:'6è',E:'1r ESO',F:'2n ESO',G:'3r ESO',H:'4t ESO'};
/* unitats d'un xiquet segons el curs: u = el curs, plus = el següent (Avançat), prev = l'anterior (Repàs del curs passat) */
window.unitatsDe=function(L){const C=window.CURSOS,N=window.NIVELLS,i=N.indexOf(L),nx=N[i+1],pv=N[i-1];
 const num=(u,p)=>u.filter(x=>/^\d+$/.test(x[0])).map(([id,n,gs])=>[p+id,n,gs]);
 return{curs:C[L].curs,L,u:C[L].u,
  plus:nx?{L:nx,nom:'Avançat · '+window.CURS_CURT[nx],u:num(C[nx].u,'A')}:{L,nom:'Avançat',u:[]},
  prev:pv?{L:pv,nom:'Repàs del curs passat · '+window.CURS_CURT[pv],u:num(C[pv].u,'R')}:{L,nom:'',u:[]}}};
/* curs triat per a cada xiquet (o el de per defecte) */
window.cursDe=function(who){let c={};try{c=(JSON.parse(localStorage.getItem('repas-mates-v1'))||{}).curs||{}}catch(e){}
 const L=c[who];return window.CURSOS[L]?L:window.CURS_DEF[who]};
window.UNITATS={};for(const w of Object.keys(window.CURS_DEF))window.UNITATS[w]=window.unitatsDe(window.cursDe(w));

