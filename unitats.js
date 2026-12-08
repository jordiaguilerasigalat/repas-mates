// Unitats del curs de cada alumne i habilitats (generador + nivell) de cada unitat.
// Nivells: M = 5é, P = 6é, E = 1r ESO, F = 2n ESO.  Per a afegir una habilitat a una unitat, afig el seu id a la llista.
window.UNITATS={
 Marc:{curs:'5é de primària',L:'M',u:[
  ['1','Els nombres naturals',['n_valor','n_llegir','n_descompon','n_antpost','n_ordenar','n_buit','n_serie','n_entre','n_arrod','n_romans','n_romans2','c_desenes','pr_compra','vf_nat','fl_flaix','rv_estima']],
  ['2','La multiplicació i les potències',['o_distrib','o_factcomu','o_mult','o_multzeros','o_pot','o_comb','o_parentesis','o_estima','c_mental','pr_passos','te_comb','vf_nat','rv_operacio','rv_estima']],
  ['3','La divisió. Múltiples i divisors',['o_div','n_multiples','n_divisors','c_mental','pr_repartir','pr_passos','vf_nat','fl_flaix','rv_operacio']],
  ['4','Les figures geomètriques',['g_triangles','g_quadri','g_circ','g_rectes','g_simetria','g_translacio','vf_geo','g_simcompleta','g_traslada','g_eixos','g_regle']],
  ['5','Les fraccions. Comparació',['f_llegir','f_lectura','f_unitat','f_comparar','f_ordenar','f_dun','pr_fraccio','vf_frac']],
  ['6','Les fraccions. Suma i resta',['f_divisio','f_equiv','f_mixt','f_suma','f_recta','pr_fraccio','te_frac','vf_frac']],
  ['7','Els nombres decimals',['d_valor','d_comparar','d_arrod','d_frac','p_percent','p_augment','vf_dec']],
  ['8','Operacions amb nombres decimals',['d_suma','d_mult','d_div','d_parentesis','d_estima','c_mental','pr_compra','te_dec','vf_dec','fl_flaix','rv_taula','rv_oferta']],
  ['9','Les unitats de mesura',['m_unitat','m_conv','m_comparar','m_complexa','m_sup','pr_mesura','g_regle']],
  ['10','Àrees de figures planes',['a_perim','a_area','a_circ','a_compost','a_quad','pr_area','g_comptaarea','g_pintaarea']],
  ['11','El sistema sexagesimal',['s_temps','s_angles','g_angletipus','g_angmesura','g_angfer','g_anglecalc','vf_geo','rv_horari']],
  ['12','Probabilitat i estadística',['e_possible','e_prob','e_freq','e_mitjana','e_grafic','g_coord','rv_grafic']]],
 plus:{L:'P',nom:'Avançat · 6é',u:[
  ['A1','Enters i potències',['z_pot01','vf_enters','z_comparar','z_suma','z_llevar','z_mult','pr_enters','o_pot','o_parentesis']],
  ['A2','Divisibilitat',['n_primers','n_factor','n_mcd','n_mcm','pr_mcmmcd']],
  ['A3','Fraccions',['f_simpl','f_comparar','f_suma','f_mult','pr_fraccio']],
  ['A4','Decimals i percentatges',['d_mult','d_div','p_percent','p_augment','pr_percent']],
  ['A5','Proporcionalitat',['p_prop','p_directa','p_repart','p_percent','pr_prop']],
  ['A6','Geometria i mesura',['g_anglecalc','a_area','a_circ','m_sup','g_coord']],
  ['A7','Estadística i probabilitat',['e_mitjana','e_freq','e_prob','e_grafic']]]}},
 Emma:{curs:'1r d\'ESO',L:'E',u:[
  ['1','Divisibilitat',['o_pot','n_multiples','n_divisors','n_primers','n_factor','n_mcd','n_mcm','n_xifra','pr_mcmmcd','z_pot01','vf_divis','te_pot','fl_flaix']],
  ['2','Nombres enters',['z_comparar','z_suma','z_llevar','z_mult','z_pot','z_comb','z_claudators','pr_enters','vf_enters','te_comb','fl_flaix']],
  ['3','Fraccions',['f_unitat','f_equiv','f_simpl','f_comparar','f_suma','f_mult','f_comb','f_parentesis','f_recta','f_dun','pr_fraccio','vf_frac','te_frac','rv_grafic']],
  ['4','Nombres decimals',['d_comparar','d_arrod','c_mental','d_suma','d_mult','d_div','d_frac','d_classif','vf_dec','te_dec','rv_taula']],
  ['5','Àlgebra',['a_traduir','a_valor','a_monomis','a_sol','a_eq','pr_equacio','vf_alg','te_eq']],
  ['6','Proporcionalitat i percentatges',['p_prop','p_directa','p_repart','p_percent','p_augment','pr_percent','pr_prop','rv_oferta']],
  ['7','Rectes i angles',['g_rectes','g_angletipus','s_angles','g_anglecalc','g_angfer','g_simetria','vf_geo','g_simcompleta','g_eixos']],
  ['8','Triangles',['g_triangles','g_trexist','g_anglecalc','g_rectes','g_pitag','g_esrect','vf_geo']],
  ['9','Quadrilàters i circumferència',['g_quadri','g_paral','g_regular','g_circ','g_anglecalc','a_circ','vf_geo','g_eixos']],
  ['10','Perímetres i àrees',['a_perim','a_area','a_circ','a_compost','pr_area','g_comptaarea','g_pintaarea']],
  ['11','Funcions',['g_coord','fn_quadrant','fn_taula','fn_grafica','p_directa','g_traslada']],
  ['12','Estadística i probabilitat',['e_variables','e_freq','e_grafic','e_mitjana','e_possible','e_prob','rv_grafic']]],
 plus:{L:'F',nom:'Avançat · 2n ESO',u:[
  ['A1','Enters, fraccions i potències',['z_claudators','z_comb','z_pot','f_comb','f_parentesis','o_pot']],
  ['A2','Proporcionalitat i percentatges',['p_repart','p_augment','pr_percent','pr_prop']],
  ['A3','Equacions',['a_valor','a_monomis','a_sol','a_eq','pr_equacio']],
  ['A4','Teorema de Pitàgores',['g_pitag','g_esrect','a_area','a_perim']],
  ['A5','Funcions',['fn_taula','fn_grafica','g_coord','p_directa']],
  ['A6','Estadística',['e_mitjana','e_freq','e_grafic','e_prob']]]}}};
