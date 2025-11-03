import { SchoolClass, AuthorizedPerson, Student } from './types';

interface StudentRawData {
  name: string;
  father: string | null;
  mother: string | null;
  authorizedText: string | null;
}

const parseAuthorized = (text: string | null): AuthorizedPerson[] => {
  if (!text || text.trim() === '-' || text.trim() === '') return [];
  return text.split(',').map(personStr => {
    const match = personStr.trim().match(/(.*?)\s*\((.*?)\)/);
    if (match) {
      // Fix for OCR error where (Ανό) was read instead of (avó)
      const relationship = match[2].trim().toLowerCase().replace('ανό', 'avó');
      return { name: match[1].trim(), relationship };
    }
    return { name: personStr.trim(), relationship: '' };
  }).filter(p => p.name);
};

const processStudentData = (rawData: StudentRawData[], shift: 'I' | 'M' | 'T'): Student[] => {
    return rawData.map(data => {
        const authorized: AuthorizedPerson[] = [];
        if (data.father && data.father.trim() !== '-' && data.father.trim() !== '') {
            authorized.push({ name: data.father.trim(), relationship: 'pai' });
        }
        if (data.mother && data.mother.trim() !== '-' && data.mother.trim() !== '') {
            authorized.push({ name: data.mother.trim(), relationship: 'mãe' });
        }

        const otherAuthorized = parseAuthorized(data.authorizedText);

        return {
            name: data.name,
            authorized: [...authorized, ...otherAuthorized],
            shift: shift
        };
    });
};

const JARDIM_1_A_RAW: StudentRawData[] = [
  { name: 'Adriel Kremer dos Santos', father: 'Anderson dos Santos', mother: 'Karina Kremer', authorizedText: 'Geni (avó), Carla (tia)' },
  { name: 'Agatha Kuhn Duarte', father: 'Michael Oliveira Duarte', mother: 'Juniara da Rosa Kuhn', authorizedText: 'Alcindo Duarte (avô), Sirlei da Rosa (avó), Juliana (madrinha)' },
  { name: 'Alanna Müller de Souza', father: 'Gabriel Silveira de Souza', mother: 'Rafaela Vitória Muller', authorizedText: 'Carina Ferreira (avó), Enilda de Fátima Ferreira (bisavó), Rodrigo Müller (avô), Diego Müller (tio), Andrieli Silva (tia)' },
  { name: 'Andréia Nicole Rauber da Silva', father: 'Rodrigo Lopes da Silva', mother: 'Keith Meri Rauber', authorizedText: 'Fernanda (madrinha), Ágatha (madrinha), Jacinta (avó), Daiane (vizinha)' },
  { name: 'Andriély Saiber de Azevedo', father: 'Alan Fabiano de Azevedo Silva', mother: 'Rharmôni Saiber', authorizedText: 'Silvia (tia), Luiza (avó), Adelino (avô), Coraldine (tia), Evelyn (tia)' },
  { name: 'Ayana dos Santos de Araujo Vieira', father: 'Kauê de Souza Vieira', mother: 'Danielle dos Santos de Araújo', authorizedText: 'Luciana dos Santos (avó), Wesley Araújo (tio), Janivon Araujo (avô), Bruno Porto (padrasto)' },
  { name: 'Bettina Karr Friedrich', father: 'Jeferson Mauri Friedrich', mother: 'Angelica Angelita Santos Karr', authorizedText: 'Ângela (tia), Andresa (tia), Eliardo (tio), Lígia (transporte)' },
  { name: 'Davi Marques Rodrigues', father: 'Marcos Alexandre Rodrigues', mother: 'Franciele Marques Bueno', authorizedText: 'Natália (tia), Juciane (avó), Ligia (transporte)' },
  { name: 'Eloísa Elena Leite', father: '-', mother: 'Luana Gabriele Leite', authorizedText: 'Simonela (avó), Paloma Gomes (vizinha), Daniela (vizinha)' },
  { name: 'Gustavo Pinheiro Nobre', father: 'Marcos Alexandre Nobre', mother: 'Roselaine Pinheiro', authorizedText: '-' },
  { name: 'Heitor de Azeredo Padilha', father: 'Leonardo Padilha', mother: 'Carine de Azeredo da Silva', authorizedText: 'Valeska Dutra (avó), Alex (vizinho)' },
  { name: 'Heloísa de Azeredo Padilha', father: 'Leonardo Padilha', mother: 'Carine de Azeredo da Silva', authorizedText: 'Valeska Dutra (avó), Alex (vizinho)' },
  { name: 'Lara dos Santos Nessy de Moraes', father: 'Raicon Reinaldo Nessy de Moraes', mother: 'Amanda Caroline dos Santos', authorizedText: 'Albino (avô), Vera (avó)' },
  { name: 'Lucas Nonnemacher da Silva', father: 'Vagner Rodrigo da Silva', mother: 'Jussiane Elisa Nonnemacher', authorizedText: 'Ruben (avô), Nedir (avó)' },
  { name: 'Luísa Clara Kobs Melo', father: 'Cesar Cortes Melo', mother: 'Clarice Inês Kobs', authorizedText: 'Evani Pereira da Costa (babá), Guilherme Leonardo Kobs de Azevedo (irmão)' },
  { name: 'Luiza Mel Milk Millarch', father: 'Rogério Millarch', mother: 'Adriana Silva Milk', authorizedText: 'Daiane (babá), Isabel (tia), Kaiane (irmã), Elisiane (tia)' },
  { name: 'Maitê Cardoso Machado', father: 'Luis Adelson Antunes Machado', mother: 'Ângela Maria de Moura Cardoso', authorizedText: 'Amélia (avó), Luiz Antônio (avô), Caroline Greinert (irmã), Daiane Greinert (irmã), Isaac Simões (cunhado)' },
  { name: 'Miguel Vilagran da Rocha', father: 'Jesus Laio Severo da Rocha', mother: 'Yasmin Vilagran Campos da Rocha', authorizedText: 'Tânia (avó), Maria Olga (tia), Marco Aurélio (avô), Euclides Estevão (tio)' },
  { name: 'Nycollas Ravi da Silva Ferreira', father: 'Natanael Ferreira de Vargas', mother: 'Simone da Silva', authorizedText: 'Irena da Silva (avó), Virgínia Orth (madrinha), Paulo (padrinho), Zeni Ferreira (avó), Marilene (vizinha)' },
  { name: 'Otávio Noah da Silva', father: 'Adriano Rodrigues da Silva', mother: 'Crislaine Regina da Silva', authorizedText: 'Adriele (irmã), Vera Teresinha (avó), Marcelo (tio), Raquel (tia), José Eli (vizinho), Isadora da Silva, Maria Eufrásia (madrinha), Édina (tia), Lauren (irmã), Valentina (irmã)' },
  { name: 'Pietra Rodrigues de Oliveira', father: 'Marcos Roberto de Oliveira', mother: 'Sheila Rodrigues Pereira', authorizedText: 'Paula (babá), Ramom (irmão), Tina (avó)' },
  { name: 'Pyetro Borges Moraes', father: 'Wanderly da Silva Moraes', mother: 'Caiana Borges Falkemberg', authorizedText: 'Luana Borges (tia), Yasmin (tia), Christian Azevedo (tio), Cláudia (babá)' },
  { name: 'Rayque Benjamim da Costa', father: 'Marcelo Giovani da Costa', mother: 'Raquel Rodrigues da Silva da Costa', authorizedText: 'Adriano (tio), Crislaine (tia), Diana (tia), Eliane (madrinha), Brayan (irmão)' },
  { name: 'Sophia Gabrielli Rossato de Souza', father: 'Róbson de Souza', mother: 'Mauana Grasieli Nunes Rossato', authorizedText: 'Sirlei (avó), Amildo (avô), Jenifer (irmã)' },
  { name: 'Theylon Miguel Nunes dos Santos', father: 'Bruno Ramão dos Santos', mother: 'Aline Bueno Nunes', authorizedText: 'Marlice (avó), Alexandre (tio), Alessandro (tio), Jenifer (tia), Caiana' },
  { name: 'Zoe Ramos Marques', father: 'Arílson Marques Monteiro', mother: 'Maria Eduarda Ramos da Sila', authorizedText: 'Jôse (avó), Roberto (avô)' },
];

const JARDIM_1_B_RAW: StudentRawData[] = [
  { name: 'Alice Manuela de Souza Dutra', father: 'Bruno Tiago Dutra', mother: 'Bianca Denise Franca de Souza', authorizedText: 'Ana Lúcia Cardoso da Silva (avó), Cibele Dutra (tia), Camila (tia), Ortenila (bisavó), Mateus Pereira Barreto' },
  { name: 'Ana Carolina de Oliveira', father: 'Luis Sidinei de Oliveira', mother: 'Janine D\'Avila de Oliveira', authorizedText: 'Joaquim Freitas de Oliveira (avô), Salete D\'Avila de Oliveira (avó)' },
  { name: 'Anthony da Motta Botelho', father: 'Paulo Sergio Botelho', mother: 'Rita Daiani da Motta', authorizedText: 'João da Motta (avô), Maria Celoí dos Santos (avó), Maria Noemi de Mello (vizinha)' },
  { name: 'Ashely Valentina Sosa Santil', father: 'John Michael Sosa Blanco', mother: 'Mary Angela Santil', authorizedText: null },
  { name: 'Benício Espindola Hindersmann', father: 'Carlos Alexandre Hindersmann', mother: 'Divane Espindola Pinto', authorizedText: 'Clara Espíndola (avó)' },
  { name: 'Benjamyn da Rosa Sarmento', father: 'Alexandre de Mello Sarmento', mother: 'Maxcidréia da Rosa', authorizedText: 'Nadir (avó), Maria Laura (irmã), Samara Luísa (irmã), Andreia (tia), Alesandra (madrinha), Rosemere (tia)' },
  { name: 'Gabriel Henrique da Costa', father: 'Ramon Souza da Costa', mother: 'Elisa Lopes Henrique da Silva', authorizedText: 'Maria Celoí (avó), Dileta (avó), Luciane (tia), Adria (tia), Mateus (tio)' },
  { name: 'Geovanna Beatriz Conceição Santos', father: 'Fernando Conceição Santos', mother: 'Grace Kelly Dörr', authorizedText: 'Vitória (madrinha), Geci (avó), Paulo (avô), Claudete Gomes (babá)' },
  { name: 'Gustavo Schommer Moraes', father: 'Fernando Moraes', mother: 'Andressa Schommer', authorizedText: 'Ereni (avó), Transporte Escolar' },
  { name: 'Heitor Rosa Cabral da Silva', father: 'Samir Cabral da Silva', mother: 'Angélica Rosa da Silva', authorizedText: 'Jéssica (tia), Andréia (tia), Maria (avó), Varlete (avó), Lígia (transporte)' },
  { name: 'Helena Caye', father: 'Guilherme Caye Leal', mother: 'Gabriela Bender', authorizedText: 'Carmem Rosa (avó), Elisson Rambor (avô)' },
  { name: 'Heloisa Magalhães Mafra', father: 'Berenes Mafra Neto', mother: 'Irene Magalhães Mafra', authorizedText: 'Catiúscia Rodrigues (tia), Catiane Mafra (tia), Janete (tia)' },
  { name: 'Isaque Teixeira Cardoso', father: 'David Luciano de Oliveira Cardoso', mother: 'Isadora Rosa Teixeira', authorizedText: 'Rosângela (Avó), Emílio (avô)' },
  { name: 'Joaquim de Oliveira Cezar do Nascimento', father: 'Daniel Cezar do Nascimento', mother: 'Kamila Mairê Santos de Oliveira', authorizedText: 'Margarete (avó), Lígia (transporte)' },
  { name: 'Kauã dos Santos de Campos Ferreira', father: 'Eliandro Dutra Ferreira', mother: 'Grasiela dos Santos de Campos', authorizedText: 'Marinês (avó), Gabriela (tia), Ladia (bisavó), Jó (tio), Maria Aparecida (tia), Francis (prima)' },
  { name: 'Laura Beatrís Matias Dias', father: 'Bruno Juliano Dias', mother: 'Luciana Matias dos Santos', authorizedText: 'Monique, Kimberlly Yasmin dos Santos' },
  { name: 'Lívia Caetano Brum', father: 'Januário Francisco dos Santos Brum', mother: 'Évelin Fernandes Caetano', authorizedText: 'Andréa (avó), Glaci (avó), Adriana (tia), Luiís Carlos (tio)' },
  { name: 'Lorena Schmidt Silva', father: 'Jéferson Silva', mother: 'Júlia Sost Schmidt', authorizedText: 'Cleira Lúcia Alexandre Silva (avó), Nilton da Silveira da Silva (avô), Nirtes Maria Sost (avó), Patrícia de Vargas Matte' },
  { name: 'Manuella Eduarda Fritsch', father: 'Lucas Rafael Fritsch', mother: 'Simone Andréa Krug', authorizedText: 'Roberto (avô), Ana Patrícia (tia), Suzana/Valquir (transporte)' },
  { name: 'Maria Cecília de Quadros Martins', father: 'Eduardo da Silva Martins', mother: 'Samanta de Quadros Boeira', authorizedText: 'Marilei (avó)' },
  { name: 'Maria Isadora da Silva', father: 'Patrick da Silva', mother: 'Vanessa Silva Rodrigues', authorizedText: 'Patrícia da Silva (tia), Eduarda da Silva (tia), Luis Henrique (tio), Ângela da Silva (avó)' },
  { name: 'Maria Luíza de Quadros Martins', father: 'Eduardo da Silva Martins', mother: 'Samanta de Quadros Boeira', authorizedText: 'Marilei (avó)' },
  { name: 'Mateus da Cruz Ackermann', father: 'Alexandro Luiz Ackermann', mother: 'Débora Luíse Machado da Cruz', authorizedText: 'Raquel da Silva (madrinha), Eva Machado (avó)' },
  { name: 'Miguel Augusto de Borba de Oliveira', father: 'Édson Leandro da Fonseca de Oliveira', mother: 'Brenda Adrielle de Borba', authorizedText: 'Volmildo (avô), Nalva (avó), Cleusa (avó), Kerolin (tia), Ana Paula (tia)' },
  { name: 'Mirela Millarch Leal', father: 'Leonardo Rodrigues Leal', mother: 'Kaiane Marcelle Millarch', authorizedText: 'Rogério (avô), Adriana (avó), Vanessa (vizinha), Lígia (transporte)' },
  { name: 'Miriã Vitória da Silva Teixeira', father: 'Márcio José Teixeira', mother: 'Cristina Gomes da Silva', authorizedText: 'Ana Paula (tia), Ticiane (tia)' },
  { name: 'Pedro Henrique Dias Flores', father: 'Rafael Martins Flores', mother: 'Kassandra Dias da Silva', authorizedText: 'Maristela (avó)' },
  { name: 'Pérola Beatriz Luz de Avila', father: 'David Álisson Silveira de Avila', mother: 'Ana Júlia de Fátima Luz da Silva', authorizedText: 'Jéferson (avô), Valéria (avó), Daniel (transporte)' },
  { name: 'Rafaela de Abertol Ferreira', father: 'Roni Cleber Ferreira', mother: 'Daniela de Abertol', authorizedText: 'Natália Boos (amiga), Anderson (amigo), Soleide Abertol (avó)' },
  { name: 'Ryan Arthur da Silva Xavier', father: 'Yan Carlos Teixeira Xavier', mother: 'Josiele Fernanda da Silva Dorneles', authorizedText: 'Jocimara (tia), Paulinho (avô), Tainara (prima), Vitória (prima), Pedro (bisavô), Mainara (prima)' },
  { name: 'Sara Ramos Oliveira Prates', father: 'Pedro Júnior Oliveira Prates', mother: 'Alice Ferreira Ramos Prates', authorizedText: 'Lirde (avó), Adilson (tio), Patrícia (tia), Elisabete (avó)' },
  { name: 'Thayler Neomar Martinez Sarache', father: 'Anyelo Neomar Martinez Gil', mother: 'Crismary Sarache Marquina', authorizedText: null },
  { name: 'Thaylor Miguel Camargo de Azevedo', father: 'Leonardo do Nascimento de Azevedo', mother: 'Vitória Gabriela Camargo Carvalho', authorizedText: 'Tamara (tia), Leandro (tio), Michele (tia)' },
  { name: 'Theodoro Rosa Botelho', father: 'Bruno Mello Botelho', mother: 'Elisiane Rosa', authorizedText: 'Daiane Martins (babá)' },
];

const JARDIM_1_C_RAW: StudentRawData[] = [
  { name: 'Adriele Carvalho Graeff', father: 'Maurício Graeff Bueno', mother: 'Bruna de Souza Carvalho', authorizedText: 'Maria Noeli (avó)' },
  { name: 'Agnes de Menezes Antunes', father: 'Vicente Antunes Ataia', mother: 'Maria Vitória de Azeredo de Menezes', authorizedText: 'Patrícia (tia), Silvia Claudete (avó), Luis Carlos (tio), Luis Felipe (tio), Luan (tio), Guilherme Vieira Lopes' },
  { name: 'Állan Gabriel Nagel de Lima', father: 'André Machado de Lima', mother: 'Crislaine Nagel', authorizedText: 'Maria Luísa de Lima (avó), Jocelino Machado de Lima (avô), Lígia (transporte)' },
  { name: 'Anthony Gabriel Almeida Vaz', father: '-', mother: 'Tamara Almeida Vaz', authorizedText: null },
  { name: 'Arthur Moreira de Souza Felix', father: 'Lucas de Freitas Felix', mother: 'Diene Amaral Moreira de Souza', authorizedText: 'Victória (esposa da mãe), Vitória Martins (amiga), Santa (avó), Volmir (avô), Wesley Amaral Moreira de Souza (tio), Sibele Amaral (avó)' },
  { name: 'Aurora Francine Atkinson Arend', father: 'Lucas Felipe Arend', mother: 'Mônica Atkinson de Andrade', authorizedText: 'Paula (avó), Vitória (tia), Fernando (tio), Marcelo Vargas da Silva, Cíntia (tia)' },
  { name: 'Ayla Sofia de Campos Monteiro', father: 'Diego Cardoso Monteiro', mother: 'Débora Carolina de Campos', authorizedText: 'Janete Pereira (avó), Kauã Pareira (tio), Ágata Vitória de Campos Lopes, Bruna (tia), Elizandra (tia)' },
  { name: 'Bernardo Toledo de Lima Gomes', father: 'Álisson Abraão Espíndola Gomes', mother: 'Jéssica Talia Toledo de Lima', authorizedText: 'Stephany (tia), Ronaldo (padrasto)' },
  { name: 'Brayan Cheron da Silva', father: 'Mário Sérgio da Silva', mother: 'Jessica Viviane Cheron', authorizedText: 'Auri (avô)' },
  { name: 'Derick Machado dos Santos', father: 'Luís Gustavo dos Santos', mother: 'Keila Melissa Machado', authorizedText: 'Jelffer Gabriel (tio), Berenice (avó), Cléber (avô), Maria Aparecida' },
  { name: 'Enzo Gabriel Hesper Zanatta', father: 'Marcio Zanatta', mother: 'Letícia Mello Hesper', authorizedText: 'Édina (tia), Rosane Ferreira (vizinha), Patrícia Gomes (madrinha), Kemily (vizinha), Vanderléia (tia), Patrícia Santiago (babá)' },
  { name: 'Esther Elena Bolivar Castro', father: 'Albaro Antonio Bolivar Suarez', mother: 'Sabrina Desiree Castro Laffe', authorizedText: 'Gabriel Jesus (irmão)' },
  { name: 'Isabela Luísa de Lima', father: 'Luís Carlos Júnior de Lima', mother: 'Amanda Steain dos Santos', authorizedText: 'Cláudia Gomes de Lima (avó), Luís Carlos de Lima (avô)' },
  { name: 'Isabelly Sofia Soares Martins', father: 'Wesley Martins do Nascimento', mother: 'Pamela Soares Camargo', authorizedText: 'Áquila Soares (avó), Ligia (transporte)' },
  { name: 'Isis Helena Oliveira Veloso', father: 'Valmir Carlos Veloso', mother: 'Luana dos Santos Oliveira', authorizedText: null },
  { name: 'Ísis Simas Machado', father: 'Juliano Vargas Machado', mother: 'Morgana dos Santos Simas', authorizedText: 'Onofre (avô), Ishabelli (irmã), Simone (babá), Letícia' },
  { name: 'João Miguel da Silva Dornelles', father: 'Jonas Daniel da Silva Dornelles', mother: 'Bruna da Silva Castro', authorizedText: 'Jesus Luís (avô), Lurdes (avó), Greice (madrasta)' },
  { name: 'Joaquim Augusto Camera Alves', father: 'Gabriel Silva Alves', mother: 'Raquel Portela Camera', authorizedText: 'Márcia (avó), Ana Júlia (tia), Sérgio Augusto (avô), Rodrigo (tio), Luís Fernando (padrasto), Letícia Kern (madrasta)' },
  { name: 'Johann Löhder Bonato', father: 'Henri Bonato de Castilhos', mother: 'Vitória Löhder', authorizedText: 'Geslaine (avó)' },
  { name: 'Kauan Campos Medeiros', father: 'Michel Arão dos Santos Medeiros', mother: 'Vanessa Campos Silveira', authorizedText: 'Sirlei (avó), transporte' },
  { name: 'Kemilly Jasmim Machado', father: 'Romar Machado', mother: 'Daniela Pereira', authorizedText: 'Darci Pereira (avô)' },
  { name: 'Larissa dos Santos Cabreira', father: 'Cléberton Andrigo Cabreira', mother: 'Marciele Machado dos Santos', authorizedText: 'Marcia (avó), Mateus Cavaleiro (tio), Lucas Cavaleiro (tio), Ângela (madrinha), Luís Adelson (padrinho)' },
  { name: 'Laura Olindina de Carvalho Ribeiro', father: 'Valter Funari Ribeiro', mother: 'France Dayse Miranda de Carvalho', authorizedText: null },
  { name: 'Lavínia Mirian Furtado', father: '-', mother: 'Evelin Cristina dos Santos Furtado', authorizedText: 'Suelen Furtado (tia), Jackson (padrasto), Valmir Furtado (avô), Angélica (tia), Valdenir (tio), Josimara (tia)' },
  { name: 'Luísa Borcatt de Azeredo', father: 'Luís Carlos de Azeredo', mother: 'Patrícia Digeanine Borcatt', authorizedText: 'Silvia (tia), Luís Felipe (tio), Luan Fernando (tio), Maria Vitória (tia), Guilherme Vieira Lopes' },
  { name: 'Manuela Decusati Leandro', father: 'Tiago William Lima Leandro', mother: 'Fernanda Decusati Leandro', authorizedText: 'Claudia Gomes (vizinha), Ronaldo Jaeger (avô), Carolina Jaeger (madrinha)' },
  { name: 'Maria Eduarda Lino Guedes', father: 'Maicon Cristiano Guedes', mother: 'Maiara Michelle Vargas Lino', authorizedText: null },
  { name: 'Maria Júlia Ogliari Rosa', father: 'Júnior Pereira Rosa', mother: 'Laura Andriele do Amaral Ogliari', authorizedText: 'Valdir (avô), Dionéia (avó), Letícia (tia), Vanderlei (avô), Jaíne (tia)' },
  { name: 'Mariana Mendes Schneider', father: 'Márcio Schneider de Azevedo', mother: 'Geovana Mendes Pires', authorizedText: 'Jairo Luís Carvalho Pires (avô)' },
  { name: 'Mônica Carrera Hummes', father: 'Fabio Hummes', mother: 'Josefina Carrera', authorizedText: 'Carlos Hummes (irmão), João Hummes (avô)' },
  { name: 'Sophia da Rosa Motta', father: 'Diego Júnior da Silva da Motta', mother: 'Lisiane da Rosa', authorizedText: 'Patrícia Souza (madrinha), Eduarda Griebler (irmã), Maria Fabiana da Motta (Ανό)' },
  { name: 'Stefan Lira Augustin', father: 'Maurilio Branco Augustin', mother: 'Simone Lira', authorizedText: 'Érisson Meireles (padrasto), Silvia Lira (avó), Osmar Lira (avô), Nadria Lira (tia)' },
  { name: 'Theodoro da Silva de Souza', father: 'Juliano de Souza', mother: 'Vanessa Mariana da Silva', authorizedText: 'Milene (avó), Vanderlei (avô), Victor (tio), Geovana (tia), Irma Letícia (vizinha)' },
  { name: 'Valentin de Souza Heitelvan', father: 'Leonardo da Veiga Heitelvan', mother: 'Catiele de Souza Rodrigues', authorizedText: 'Carla (transporte), Rosaura (avó), Milde (tia)' },
  { name: 'Valentina França Junges', father: 'Luís Marcelo da Silva Junges', mother: 'Angélica Aparecida Dreher França', authorizedText: 'Loreci (avó), André (avô)' },
  { name: 'Yngrid Cardoso Rollin', father: 'Juliano Rollin', mother: 'Tatiane de Vargas Cardoso', authorizedText: 'Maria Helena (avó), Kétlin Silva (prima), Michele da Silva (tia)' },
  { name: 'Yuri Franzen Flores', father: 'Guilherme Cardoso Flores', mother: 'Eduarda Franzen Kuhn', authorizedText: 'Daniel (avô), Carla (avó), Priscila (avó)' },
  { name: 'Zoe Seixas de Oliveira', father: 'Matheus Machado de Oliveira', mother: 'Irma Alice Seixas da Silva', authorizedText: 'Irma Letícia (avó), Katleen Seixas (tia), Jéssica (tia), Lucas (tio)' },
];

const JARDIM_2_A_RAW: StudentRawData[] = [
  { name: 'Allana Vieira Coimbra', father: 'Diego de Borba Coimbra', mother: 'Veridiana da Motta Vieira', authorizedText: 'Tiago (tio), Pedro (avô), Mara (avó), Jéssica (tia), Emily Borba (tia)' },
  { name: 'Andrieli Vedoi Ferreira', father: 'Éricles Ferreira da Rosa', mother: 'Patrícia Vedoi', authorizedText: 'Vanessa Vedoi' },
  { name: 'Augusto Griebeler König', father: 'Márcio Antônio König', mother: 'Marceline Alesandra Griebeler', authorizedText: 'Eleci (avó), Luiz (avô), Leandro (amigo)' },
  { name: 'Camilly Vieira Coimbra', father: 'Diego de Borba Coimbra', mother: 'Veridiana da Motta Vieira', authorizedText: 'Tiago (tio), Pedro (avô), Mara (avó), Jéssica (tia), Emily Borba (tia)' },
  { name: 'Enzo Otávio Regino Pereira', father: 'Marlon Pereira Dias', mother: 'Larissa Anieli Regino', authorizedText: 'Rejane (avó), Rosimere (Avó), Luciani (tia), Poliana (prima), Angelita de Castro (tia), Ana Luísa (prima), Clédson (primo), Vanessa Silva (tia)' },
  { name: 'Gael Isaac dos Santos', father: 'Cleomar dos Santos', mother: 'Rosângela dos Santos', authorizedText: 'Romilda (avó), Luiz Paulo (avô), Cibelly (madrinha), Adriana (madrinha), Roselaine (tia), Silvania Batista Reis' },
  { name: 'Heitor Valentim da Silva Steffen', father: 'Rodrigo Steffen', mother: 'Ana Lara Telles da Silva', authorizedText: 'Solange (avó), Onofre (bisavô), Hilário (avô), Bianca (tia), Mônica (vizinha), Leandro (tio)' },
  { name: 'Helena da Silva Schneider', father: 'Brian José Schneider Passoni', mother: 'Carolina Pereira da Silva', authorizedText: 'Edson (avô), Cassiane (avó), Irma Brambila (bisavó)' },
  { name: 'Heloa Behrens Ventura', father: 'Hélio Antônio Júnior Ventura', mother: 'Kauana Behrens Fecca', authorizedText: 'Renata (babá), Jandira (babá), Adilson (padrasto)' },
  { name: 'Heloísa Sofia dos Santos Camilo', father: 'Charles Camilo Santos Silva', mother: 'Edileuza dos Santos Silva', authorizedText: 'Keila, Edson Silva (tio), Sara Monique (tia)' },
  { name: 'Ícaro Gabriel Marques da Silva', father: 'Cristian Machado da Silva', mother: 'Fabiane Daiane da Silva Marques', authorizedText: 'Vera Rosa da Silva (avó), Levir Machado da Silva (avô), Cristielen Machado da Silva (tia), Flaviane (tia), Daniela (prima)' },
  { name: 'Izadora Teixeira de Oliveira', father: 'Michael Vinícius da Silva de Oliveira', mother: 'Rana Laiz Teixeira', authorizedText: 'Janete (avó), Márcio (avô), Viviane (tia), Michele (tia), Isabel (avó), Susi (transporte), Valquir (transporte)' },
  { name: 'Jorge Rodrigues Cornelio', father: 'Jorge Luís Aguiar Cornelio', mother: 'Amilde Rodrigues', authorizedText: 'Catiele (prima), Kézia (prima), Tamiris (vizinha)' },
  { name: 'Laura de Campos de Lima', father: 'Leonardo Dias de Lima', mother: 'Bruna Walter de Campos de Lima', authorizedText: 'Martin (avô), Lídia (avó), José (avô), Bernardo (tio), Amanda (tia)' },
  { name: 'Lorenzo Schuch da Silva', father: 'Edson Gustavo da Silva', mother: 'Josiane da Gama Schuch', authorizedText: 'Celina (avó), Suelen, Daniel (tio), Elaine (tia), Roselaine (tia)' },
  { name: 'Luana Yasmin Almeida Wingert', father: 'Leandro de Lima Wingert', mother: 'Rozane Almeida', authorizedText: 'Alídia Amorim Vaz, Cristiane (tia), Junior (tio)' },
  { name: 'Mateus Rosa Machado', father: 'Sandro Machado', mother: 'Alesandra Leal Rosa Machado', authorizedText: 'Isolino (avô), Jurema (avó), Gabriel' },
  { name: 'Melina Moraes Bueno', father: 'Magnus Bueno da Silva', mother: 'Tatiane Moraes da Silva', authorizedText: 'Jane (avó), Eni Bueno (avó), Luís Sérgio (avô), Suzi/Reinaldo (transporte)' },
  { name: 'Naiely Vitória da Silva', father: 'Cássio Édson da Silva', mother: 'Cristiane Rodrigues da Silva', authorizedText: 'Bruna (tia), Denilson (tio), Patrícia (tia)' },
  { name: 'Nathália Karr Friedrich', father: 'Jeferson Mauri Friedrich', mother: 'Angelica Angelita Santos Karr', authorizedText: 'Ângela (tia), Andresa (tia), Eliardo (tio), Lígia (transporte)' },
  { name: 'Nícolas Bryan Souza', father: 'Jean Misael Souza', mother: 'Diéssica de Ávila', authorizedText: 'Sueli (avó), Simone (avó), Lauro (avô), Denis (tio), Eduardo (padrasto)' },
  { name: 'Pedro Luiz Comiotti dos Santos', father: 'Máicon Isaias Rodrigues dos Santos', mother: 'Diandra Cristina Comiotti', authorizedText: 'Maristela (avó), Luiz Carlos (avô)' },
  { name: 'Rafael Drum', father: 'Jéferson Tafarel Drum', mother: 'Marilu de Oliveira', authorizedText: 'Ivo (avô), Talia (tia)' },
  { name: 'Sue Emanuele Ferreira de Brito', father: 'Guilherme de Brito', mother: 'Juliana Ferreira Cavalheiro', authorizedText: 'Siméia (madrinha), Jane (avó), Cleusa (amiga)' },
  { name: 'Vicente da Rosa Silva', father: 'Vinícius Fernandes Silva', mother: 'Denise Duarte da Rosa', authorizedText: 'Eduarda (irma), Jardel Ferreira (cunhado), Dante Cabral Silva (avô), Claudio (avô)' },
];

const JARDIM_2_B_RAW: StudentRawData[] = [
  { name: 'Ágatha Sophia Rodrigues Heitelvan', father: 'Leonardo da Veiga Heitelvan', mother: 'Catiele de Souza Rodrigues', authorizedText: 'Carla (transporte), Rosaura (avó), Milde (tia)' },
  { name: 'Ana Clara Pereira Prestes', father: 'Felipe dos Santos Prestes', mother: 'Jéssica Maiara Salgado Pereira', authorizedText: 'Marisete (avó), Éder (tio), Marcos Vinícius (tio), Valquir (transporte), Patrícia (tia), Luan Fernando Borcati' },
  { name: 'Ana Sophia Pereira Sarmento', father: 'Jéferson Peguerino Sarmento', mother: 'Tatiane Marice Pereira', authorizedText: 'Daiana (tia), Paulo (Avô), João (tio), Manoel (avô), Teresa (vizinha)' },
  { name: 'Ana Vitória da Silva Labres', father: 'Jorge Fagner Labres', mother: 'Ana Paula Souza da Silva', authorizedText: 'Terezinha Aparecida Pereira de Souza (possui a guarda), Leontina (vizinha), Júlia Ferreira, Jocelaine Lopes' },
  { name: 'Arthur de Azevedo Duarte de Carvalho', father: 'Leandro Duarte de Carvalho', mother: 'Daniela Paola de Azevedo', authorizedText: 'Alessandra (avó), Elton (avô), Daiane, Natasha (dinda), Tânia Maria (avó)' },
  { name: 'Bento Gonçalves Volkweis', father: 'Rafael Farias Wolkweis', mother: 'Veridiana Gonçalves', authorizedText: 'Leonardo (tio)' },
  { name: 'Cecília da Silva Rosa', father: 'Eduardo Rosa da Silva', mother: 'Diandra Tainara da Silva', authorizedText: 'Miria (avó), Bianca (madrinha), Valmor (avô), Cláudia (tia)' },
  { name: 'Cecília de Oliveira Henke', father: 'Marcelo Henke de Mattos', mother: 'Bruna Flores de Oliveira', authorizedText: 'Paulo Machado (avô), Cristina Machado (avó), Eduardo Machado (padrasto), Paula Machado(tia)' },
  { name: 'Danillo Schuch Gustafson', father: 'Maxwell Pereira Gustafson', mother: 'Elaine da Gama Schuh Gustafson', authorizedText: 'Suélen (tia), Celina (avó), Rosa Maria (tia), Josiane (tia)' },
  { name: 'Davi do Nascimento da Silva', father: 'Josafá da Silva', mother: 'Silvana do Nascimento', authorizedText: 'Eva (avó)' },
  { name: 'Diovana Antonela Pacheco Vilas Nova', father: 'Josué Vilas Nova', mother: 'Roseli Pacheco', authorizedText: 'Sheila (irmã), Celoí (tia), Alice (vizinha), tia Carla (transporte)' },
  { name: 'Drey Andres Parejo Febres', father: 'Sebastian Jesus Urbina Urbina', mother: 'Andrismar Carla Febres Alen', authorizedText: 'Andrés (tio)' },
  { name: 'Élio Miguel Motta da Costa', father: 'Fábio Luís da Costa', mother: 'Maiara Maria Ortiz Motta da Costa', authorizedText: 'Rosane (avó), Osmilda (avó), Cleonice (madrinha)' },
  { name: 'Eluana Rafaely dos Santos Pereira', father: 'Luís Fernando Pereira', mother: 'Sabrina dos Santos Pereira', authorizedText: 'Darci Pereira (avô), Elenita dos Santos Pereira (avó)' },
  { name: 'Emily dos Santos Klein', father: 'Paulo Adriano Klein', mother: 'Cleonice Silva dos Santos', authorizedText: 'Marlene Aparecida da Silva dos Santos (avó), João Hilário Lousada dos Santos (avô)' },
  { name: 'Enzo Gabriel Rods Cavalheiro', father: 'Édipo Cavalheiro', mother: 'Aline Rods', authorizedText: 'Alan (tio), Sila (tia), Dani (transporte)' },
  { name: 'Fabian Jesus Grau Garcia', father: 'Jesus Alexander Grau Vilarroel', mother: 'Daniuska Fabiana Garcia Olivio', authorizedText: 'Edilia Maria Oliva (avó), Daliane Guape (prima), Liana Gonçales (prima), Branca Luz Perez' },
  { name: 'Geovana da Motta Schneider', father: 'Geovane Hans Schneider', mother: 'Gizéle Tainá da Motta', authorizedText: 'Morgana Graciele da Rosa (responsável), Adão Tiago da Motta (responsável), Ligia (transporte)' },
  { name: 'Isabella Toledo de Lima Gomes', father: 'Álisson Abraão Espíndola Gomes', mother: 'Jéssica Talia Toledo de Lima', authorizedText: 'Stephany (tia), Ronaldo (padrasto)' },
  { name: 'Isaque dos Santos Soares', father: 'Lucas Esequias Costa Soares', mother: 'Angélica Gomes dos Santos', authorizedText: 'Izabel (tia)' },
  { name: 'João Adoilayi de Mattos Sy', father: 'Sada Sy', mother: 'Kelly Machado de Mattos', authorizedText: 'Fabio Ferreira (padrasto), Isabel Machado (avó), Ledi de Fátima (bisavó)' },
  { name: 'Julie Fernanda de Souza Ferreira', father: 'Lucas Fernando Coimbra Ferreira', mother: 'Tainá de Souza de Abreu', authorizedText: 'Sirlaine (avó), João (avô), Marilene (avó), Neni (tio), Leandro (avô)' },
  { name: 'Kailaine Fernanda da Silva Bitencourt', father: 'Cleder Fernando Bitencourt', mother: 'Jéssica da Silva Silva', authorizedText: 'Maria (avó), Rafaela (tia), Maria Joeci (bisavó), Gilmar da Silva (tio), Rafael da Silva Pinto' },
  { name: 'Lívia Simone Rodrigues da Silva', father: 'Lucas da Silva Costa', mother: 'Ketlyn Rodrigues', authorizedText: 'Luciana Rodrigues (avó), Suzana Rodrigues (tia), Bianca da Silva (tia)' },
  { name: 'Lorena Micaelly da Silva Rodrigues', father: 'Luís Henrique Batista Rodrigues', mother: 'Eduarda da Silva', authorizedText: 'Vanessa (tia), Patrick (tio), Andriele (prima), Ângela (avó), Rosenaira Albertina Pinto da Silva (babá), Renata Aline Pereira, Patrícia da Silva (tia)' },
  { name: 'Lorenzo Hariel Soares Cardoso', father: 'Gabriel Cardoso dos Santos', mother: 'Êmili Júlia Soares Dorneles', authorizedText: 'Catiele Barbosa Sores (avó), Maria Eduarda Cardoso Soares (tia), Jade (tia), Suzana (transporte), Igor (tio), Tuane (tia), Michael Eduardo Feliz, Maicon Willian Reisner (dindo), Vagner Lisboa' },
  { name: 'Luan Rafael Dill Pereira', father: 'Marcelo Candido Pereira', mother: 'Kéli Dill', authorizedText: 'João Pereira (avô), Leonilda Pereira (avó), Andresa Candido (tia)' },
  { name: 'Miguel Benjamin da Silva Tavares Cunha', father: 'Josiel Tavares Cunha', mother: 'Keila Nunes da Silva', authorizedText: null },
  { name: 'Miguel Rodrigues Salgado', father: 'Éderson Salgado Pereira', mother: 'Suzana Rodrigues da Silva', authorizedText: 'Luciana (avó), Palloma Medina (tia)' },
  { name: 'Miguel Soares Fukes', father: 'Jonathan de Oliveira Fukes', mother: 'Cleonice Santos Soares', authorizedText: 'Suzana (transporte)' },
  { name: 'Nicoly Gabriela Policeno da Silva', father: 'Elivelton Hilgert da Silva', mother: 'Bruna Eduarda Policeno', authorizedText: 'Luan Felipe (padrasto), Valquir/Suzana (transporte)' },
  { name: 'Pérola da Costa Rodrigues', father: 'Jonas de Borba Rodrigues', mother: 'Raquel Santos da Costa Rodrigues', authorizedText: 'Adriele, Lígia (transporte), Paulinho (transporte), Mari (transporte), Neusa (babá), Silmara, Maria Claudete Gomes (babá)' },
  { name: 'Raví Rodrigues Ferraz', father: 'Vagner de Castro Ferraz', mother: 'Camila Rodrigues Alves Ferraz', authorizedText: 'Cátia (tia), Milene (tia), Clair (Avó), José Manoel (avô), Jeremias (tio), Lázaro (tio), Laon (tio), Anelise (tia), Vera (tia), Evelyn (madrinha)' },
  { name: 'Sophia Valentina Azevedo Caetano', father: '-', mother: 'Ana Aline Azevedo Caetano', authorizedText: 'Fátima (avó), Leonir (avô), Lucas (pai)' },
  { name: 'Théo de Oliveira da Silva', father: 'Vinicius Avila da Silva', mother: 'Marília Daniela de Oliveira', authorizedText: 'Josué da Silva (avô), Liani Avila (avó), Thalis Ávila da Silva (tio)' },
];

const JARDIM_2_C_RAW: StudentRawData[] = [
  { name: 'Alícia Gabrielly Pereira Rodrigues', father: 'Charles William da Rosa Rodrigues', mother: 'Laís Vargas Pereira', authorizedText: 'Avelino (avô), Silamara (avó), Cleomar Teixeira (padrasto), Luana Fetzcqe (madrinha)' },
  { name: 'Arthur Kyan Reinke Câmera', father: 'Cleverton Reinke da Silva', mother: 'Daniela Tainá Pinto Câmera', authorizedText: '' },
  { name: 'Ayla Sophia de Oliveira Lopes', father: 'Marcelo de Almeida Lopes', mother: 'Maria Zeldiana Monteiro de Oliveira', authorizedText: 'Teresinha (avó)' },
  { name: 'Bernardo Souza da Silva', father: 'Cléber Rodrigo da Silva', mother: 'Daiana Souza Augustin da Silva', authorizedText: 'Marilene (avó), Dário (avô)' },
  { name: 'Bernardo Tavares da Silva', father: 'Jocemar Alves da Silva', mother: 'Luciane Tavares', authorizedText: 'Maria (avó), Clédson Tavares da Silva (irmão), Marinês Tavares (tia), Carla (transporte)' },
  { name: 'Cecília Prestes Henkes', father: 'Igor de Lima Henkes', mother: 'Anny Kelly dos Santos Prestes', authorizedText: 'Vinícius (tio), Maria (avó), Pedro (avô), Simone (tia), Mariana (madrinha), Valquir (transporte), Arthur Fiuza (padrasto)' },
  { name: 'Elias Hesper Rabeba', father: 'Diego Rabeba Rolim', mother: 'Letícia Mello Hesper', authorizedText: 'Édina (tia), Rosane Ferreira (vizinha), Patrícia Gomes (madrinha), Kemily (vizinha), Vanderléia (tia), Marcio Zanatta (padrasto), Patrícia Santiago (babá)' },
  { name: 'Emanuelle Rodrigues Pacheco', father: 'Sidinei da Silva Pacheco', mother: 'Daiane Andrade Rodrigues', authorizedText: 'Zeneide (avó), Ariane Rodrigues (tia), Giovane Nascimento (tio), Arbelino (tio), Cristiane (tia)' },
  { name: 'Emanuelly Pompeu Pinheiro', father: 'Vantoir de Morais Pinheiro', mother: 'Ediane Ferreira Pompeu', authorizedText: 'Jéssica (irmã), Pâmela (irmã)' },
  { name: 'Enzo Arthur da Silva Alarcon', father: 'Sandro William de Vargas Alarcon', mother: 'Gabriela Tomaz da Silva', authorizedText: 'Geneci (avô), Sandra Mara (avó)' },
  { name: 'Enzo Gabriel Monteiro Vieira', father: 'David William da Assunção Vieira', mother: 'Maria Lisiane Monteiro', authorizedText: 'Ana Beatriz (avó), Cláudio (avô), Jean (tio)' },
  { name: 'Ester dos Santos Silva', father: 'Edson dos Santos Silva', mother: 'Monique Camara dos Santos', authorizedText: 'Edileisa dos Santos Silva (tia)' },
  { name: 'Ester Emília Prestes Cardoso', father: 'José Cardoso', mother: 'Marcela Prestes', authorizedText: 'Talia (madrinha), Evanete (madrinha), Silvana (tia), Marlene (tia), Ana Aline (vizinha)' },
  { name: 'Esther Maria Liesenfeld Mella', father: 'Daniel Mella', mother: 'Kauane Lisenfeld Alves de Oliveira', authorizedText: 'Isabel (tia), Janice (tia), Emily Vitória Mella da Silva (prima)' },
  { name: 'Gabrielly Talavitz Guedes', father: 'Guilherme Guedes', mother: 'Gislaine Falleiro Talavitz Guedes', authorizedText: 'Diego Ferreira (padrasto)' },
  { name: 'Israel da Silva Machado', father: 'Vilmar Machado', mother: 'Isabel Cavalheiro da Silva Machado', authorizedText: '' },
  { name: 'João Olavo Silva da Silva', father: 'Caio César Silva da Silva', mother: 'Sandra Regina Rocha Silva da Silva', authorizedText: 'Angelita (Avó), Edson (avô)' },
  { name: 'Joaquim Miguel Zaions Pereira', father: 'João Paulo Pereira', mother: 'Adriele Vitória da Silva Zaions', authorizedText: 'Paulo Gilberto Pereira (avô), Tatiane Pereira (tia), Lacir/Marinês (transporte)' },
  { name: 'Kauê André Gambin', father: 'Robson André Gambin', mother: 'Ailana Soares da Silva', authorizedText: 'Jean (tio), Junior Cesar Santos (avô), Natan (vizinho)' },
  { name: 'Kemilly Kiara Santos Martins da Silva', father: 'Jonatan Cris Martins da Silva', mother: 'Aline Santos da Silva', authorizedText: 'Kelly (avó), Johnatan (avô)' },
  { name: 'Lorenzo Kael Marin Machado', father: 'Fabrício Machado', mother: 'Aniele Alves Marin', authorizedText: 'Paula (tia), Paulo (avô), Mateus (tio)' },
  { name: 'Manuela Luísa Nunes de Oliveira', father: 'Vinícius Luís Silva de Oliveira', mother: 'Jóice Patrícia Dornelles Nunes', authorizedText: 'Laureni (avô), Gabriela (madrinha), Maiane (vizinha)' },
  { name: 'Maria Alice Gomes da Silva', father: 'Manoel Vítor Batista da Silva', mother: 'Aline Gomes da Rosa', authorizedText: 'Rejane (avó), Valdeli (avô), João (avô), Teresinha (avó), Vitória (irmã)' },
  { name: 'Matias Guillermo Jimenez Diaz', father: 'Felix Alexander Jimenez Garcia', mother: 'Briselis Del Valle Diaz Bastardo', authorizedText: 'Pedro Jose Garcia Hurtado (padrinho)' },
  { name: 'Miguel Arcanjo Souza da Costa', father: 'Adilson Marques', mother: 'Rosana Claudia de Azevedo Marques', authorizedText: 'Maria Rosane de Azevedo (avó), Eduardo de Azevedo Marques (irmão), Jéssica (tia), Carla Marinho (vizinha), Gustavo Fruncioli (padrinho)' },
  { name: 'Miguel da Silva Schultz', father: 'Gustavo Castilho Schultz', mother: 'Bruna Tatiele da Silva Sauthier', authorizedText: 'Valquir/Suzana (transporte), Paulo Luís Scherer (avô)' },
  { name: 'Millena Ascari Reis', father: 'Michael Reis', mother: 'Micaela Desire Ascari Machado', authorizedText: 'Dreique (avô), Leonir (avô), Doraci (avó), Silvânia (avó), Michael (tio)' },
  { name: 'Nicolas Machado da Rosa', father: 'Gerson Verde da Rosa', mother: 'Maria Clara Machado', authorizedText: 'Maria Claudete Gomes' },
  { name: 'Vitor Valentin Morais Pires', father: 'Rafael Fraga Pires', mother: 'Maiara Pavão Morais', authorizedText: 'Darlene (avó), Tabita (tia), Tainá (tia), Bianca Ávila (babá), Susana (transporte)' },
];

const MATERNAL_1_RAW: StudentRawData[] = [
  { name: 'Alice Deocelia Martins Estock', father: 'Luís Eduardo Estock', mother: 'Andriele Batista Martins', authorizedText: 'Deocelia (Avó), Lidia (Avó), Aline (tia), Zanino (avô), Tabata (madrasta), Kauane (prima)' },
  { name: 'Benício da Silva Ferreira', father: 'Natanael Ferreira de Vargas', mother: 'Simone da Silva', authorizedText: 'Irena da Silva (avó), Zeni Ferreira (avó), Virgínia (madrinha), Julia (madrinha), Paulo Matos (padrinho), Marilene Vargas (vizinha)' },
  { name: 'Eloah de Oliveira Prudente', father: 'Michael William Lacorte Prudente', mother: 'Ediane Machado de Oliveira', authorizedText: 'Inês (Avó), Olmiro (avô), Claudete (tia)' },
  { name: 'Gustavo Behrens Von Mühlen', father: 'Jorge Von Mühlen', mother: 'Kauana Behrens Fecca', authorizedText: 'Adilson (padrasto)' },
  { name: 'Heitor Behrens de Vargas', father: 'Wesley de Oliveira de Vargas', mother: 'Geise Fernanda Behrens', authorizedText: 'Viviane (avó), Raquel (vizinha), Vladimir (avô)' },
  { name: 'Helena dos Santos Boeira', father: 'Gabriel Jardim Pinto Boeira', mother: 'Anieli Tamara dos Santos', authorizedText: 'Ângela Cristina (avó), Romeu Santos (avô)' },
  { name: 'Isis Gustafson Von Mühlen', father: 'Leonardo Von Mühlen', mother: 'Ana Paula Ferreira Gustafson', authorizedText: 'Sônia (babá)' },
  { name: 'Lívia de Oliveira Barreto', father: 'Rodrigo dos Santos Barreto', mother: 'Letícia de Oliveira Pereira', authorizedText: 'Vanda (avó), Vera (avó), Clara (tia)' },
  { name: 'Luara Lopes da Silva', father: 'Mateus Gabriel da Silva', mother: 'Adria Lopes Henrique da Silva', authorizedText: 'Gerson (avô), Celoí (avó), Daiana (madrinha), Elisa (tia)' },
  { name: 'Luís Henrique de Mello', father: 'Luís Gustavo de Mello', mother: 'Tatiana Priscila dos Santos', authorizedText: 'Graça de Vargas (avó), Ivane Alves (avô), Susana/Valquir (transporte), Miguel de Mello (irmão)' },
  { name: 'Lukas Mikael dos Santos de Mello', father: 'Tiago Reni Sarmento de Mello', mother: 'Bárbara Rayanne Pereira dos Santos', authorizedText: 'Joelma (avó), Adriele (tia)' },
  { name: 'Maria Alice da Silva Mendes', father: 'Douglas Mendes', mother: 'Clara Maria dos Santos da Silva', authorizedText: 'Vera Lúcia (avó), Rejane Lacerda (babá), Letícia (tia), Rodrigo (tio), Tainara (babá)' },
  { name: 'Maria Cecília da Silva Mendes', father: 'Douglas Mendes', mother: 'Clara Maria dos Santos da Silva', authorizedText: 'Vera Lúcia (avó), Rejane Lacerda (babá), Letícia (tia), Rodrigo (tio), Tainara (babá)' },
  { name: 'Maria Clara Schmitzhaus Rodrigues', father: 'Maicon Rodrigues Monteiro', mother: 'Tamires Cristina Schmitzhaus da Fonseca', authorizedText: 'Yasmin Sabrina Fonseca (tia), Luís Fernando (avô), Thayla Gomes (tia), Lúcio Monteiro (avô), Rita Tatiane (tia)' },
  { name: 'Noah da Costa Martins', father: 'Carlos Eduardo Farias Martins', mother: 'Jaira Verônica da Costa Skakun', authorizedText: 'Sônia (avó), Jadson (tio), Maira Saiori da Costa (tia)' },
  { name: 'Robson Bernardo Moreira Dantas', father: 'Nataniel da Silva Dantas', mother: 'Malu Moreira', authorizedText: 'Robson Nunes Moreira (avô)' },
  { name: 'Samuel Caetano Farias', father: 'Matheus Farias Machado', mother: 'Paloma Caetano Moraes', authorizedText: 'Luana (babá), Quelen (tia), Maria Luiza (bisavó), João Moraes (bisavô), Nicolas Silva, Diogo Maurício (padrasto)' },
  { name: 'Santiago Camera de Souza', father: 'José Deivid de Souza', mother: 'Mirian Graciele Portela Camera', authorizedText: 'Tereza (babá)' },
  { name: 'Sofia de Abertol Ferreira', father: 'Roni Cléber Ferreira', mother: 'Daniela de Abertol Ferreira', authorizedText: 'Natália Boos (amiga), Anderson (amigo), Soleide Abertol (avó)' },
  { name: 'Theodoro Machado Sant\'Anna da Rosa', father: 'Patrick Eduardo Sant\'Anna da Rosa', mother: 'Nicole Rafaela Machado', authorizedText: 'Michele da Silva (avó), Alexandre Machado (avô), Alesandra Nunes (madrinha), Magda da Silva (bisavó), Marcius (padrinho), Gessica Machado (madrinha)' },
];

const MATERNAL_2_A_RAW: StudentRawData[] = [
  { name: 'Ágata Gabrielly Klein Schmitt', father: 'Rui Gabriel Klein Schmitt', mother: 'Rafaela Herbert', authorizedText: 'Veridiana (avó), Luan (tio), Zaca/Kelly (transporte)' },
  { name: 'Alice Araujo Brezezinski', father: 'Anderson Brezezinski', mother: 'Janaina Costa Araujo', authorizedText: 'Roseni Borges (vizinha), Paula Cristiane Vargas (vizinha), Cézar (vizinho)' },
  { name: 'Alice Fiuza Garcia', father: 'Luís Gustavo Garcia', mother: 'Simoni Leipelt Fiuza', authorizedText: null },
  { name: 'Anthony Lopes Fernandes', father: 'Lucas Garcia Fernandes', mother: 'Tatiana Alves Lescano Lopes', authorizedText: 'Claudio Fernandes (avô), Gabriele Lopes (irmã), Daniela Gomes (transporte), Anthony Gomes (transporte)' },
  { name: 'Arthur de Camargo Conte', father: 'Arlei Antonio Conte', mother: 'Nicole de Camargo de Souza', authorizedText: 'Lucia Salete Conte (avó), Cleomar de Souza (avô), Andréia Lemes de Camargo (avó), Monique (tia)' },
  { name: 'Carolina da Silva Soares', father: 'Robson Salin Soares', mother: 'Angélica Tamara da Silva', authorizedText: 'Eva (avó), Antônio (avô)' },
  { name: 'Dandara Vargas Zarembski', father: 'José Rafael Zarembski Braga', mother: 'Gabriela Vargas da Silva', authorizedText: 'Mariléa (avó), Filomena (avó), Tiago (tio), Eduardo (tio)' },
  { name: 'Diana Liane da Silva Dahmer', father: 'Tiago Alexandre Dahmer', mother: 'Luíse dos Santos Vargas da Silva', authorizedText: 'Liane do Carmo de Oliveira (avó), Débora Shaiane (tia), Diego (tio), Josiane (tia)' },
  { name: 'Eric dos Santos', father: 'Bernardo Conceição dos Santos', mother: 'Greice de Souza', authorizedText: null },
  { name: 'Gonçalo Lopes Pereira', father: 'Rovanir Pavão Pereira', mother: 'Jessica Flores Lopes', authorizedText: null },
  { name: 'Isis Valentina Oliveira da Silva', father: 'Francisco Leandro Neris da Silva', mother: 'Viviane dos Santos de Oliveira', authorizedText: 'Luís Filho (tio)' },
  { name: 'Laura Vitória da Silva Alarcon', father: 'Sandro William de Vargas Alarcon', mother: 'Gabriela Tomaz da Silva', authorizedText: 'Geneci (avô), Tainá (tia)' },
  { name: 'Leonardo Ferreira Ramos', father: 'Adriano Ferreira Ramos', mother: 'Paula Juliana Martins', authorizedText: 'Janete (avó), Paulo (tio), Pedro (tio), Gabriele (tia), Daniela (vizinha), Caroline (amiga), Elizandro (vizinho)' },
  { name: 'Lívia Tavares Roza', father: 'Jéferson dos Santos Roza', mother: 'Jéssica Teresinha Fabrasil Tavares', authorizedText: 'Eliane Fabrasil de Almeida (avó)' },
  { name: 'Lucas Müller', father: 'Rodrigo José Müller', mother: 'Maristela da Silva Müller', authorizedText: null },
  { name: 'Lucas Porn Cardoso', father: 'Felipe Cardoso', mother: 'Daniele Luíse Porn Cardoso', authorizedText: 'Paulo Jovani Cardoso (avô), Sirlei (avó), Ernani Porn (avô), Roseli Porn (avó), Sirlei (vizinha)' },
  { name: 'Maitê Victória dos Santos Dalmora', father: 'Elizandro José Dalmora', mother: 'Daniela Nunes dos Santos', authorizedText: 'Paula (vizinha), Letícia (tia), Valquir (transporte), Rodrigo (tio), Adriano (vizinho)' },
  { name: 'Miguel Rodrigues Palagi', father: 'Gabriel Palagi Garcia', mother: 'Larissa Rodrigues', authorizedText: 'Maria (avó), Lauri (avô), Fernanda (avó), Leonardo (avô), Luísa (tia), Letícia (tia), Fabrício (tio)' },
  { name: 'Murilo Rempel de Oliveira', father: 'Paulo César de Oliveira', mother: 'Camila Cristina Rempel', authorizedText: 'Cláudia (babá)' },
  { name: 'Nicolas Moura de Brito', father: 'Eduardo de Quadros de Brito', mother: 'Chandra Moura da Silva', authorizedText: 'Janice (avó), Maribel (avó), Rafaeli Moura (tia), Vagner (tio)' },
  { name: 'Otávio Nascente Machado', father: 'Dejair da Silva Machado', mother: 'Kelly de Almeida Nascente', authorizedText: 'Maria Paula Nascente (tia), Tainá Nascente (tia), Paulo Nascente (avô), Paola (tia), Igor (tio), Murilo Nascente (tio)' },
  { name: 'Thomas Menezes', father: 'Leonardo Freitas de Menezes', mother: 'Francielen Yuly Menezes', authorizedText: 'Claudia Chagas (avó), Sirlene Machado da Cruz (vizinha), Maria Diles das Chagas (bisavó), Catiele Vanessa da Silva (tia)' },
];

const MATERNAL_2_B_RAW: StudentRawData[] = [
  { name: 'Alisson Alitzel Garcia Petruzzella', father: 'Freddy Samuel Garcia Quilarque', mother: 'Paola Alejandra Petruzzella Balbas', authorizedText: 'Pedro Jose Garcia Hurtado (avô), Nan Zayanahara Balbas Maurera (Avó)' },
  { name: 'Arthur Marotz Bilhar', father: 'Rudimar Bilhar de Vargas', mother: 'Mariucha Caroline Marotz Machado', authorizedText: 'Maria Vitória (babá), Silvana Bilhar (avó), Letícia de Oliveira Pereira (tia), Rodrigo dos Santos Barreto (tio)' },
  { name: 'Augusto Henrique Bueno da Rosa', father: 'Gabriel Gomes da Rosa', mother: 'Sarah Rosane dos Santos', authorizedText: 'Jociméia (avó), Tiago (avô), Valdeli (avô)' },
  { name: 'Ayla Gabriela Rodrigues de Andrade', father: 'Júnior dos Santos de Andrade', mother: 'Quézia Larissa de Souza Rodrigues', authorizedText: 'Catiele (tia), Carla (transporte)' },
  { name: 'Bernardo Greinert Simões de Avila', father: 'Isaac Simões de Avila', mother: 'Daiane Cardoso Greinert', authorizedText: 'Ângela Maria de Moura Cardoso (avó)' },
  { name: 'Calebe Nunes de Almeida', father: 'Cristiano Luís de Almeida', mother: 'Larissa Gracieli Nunes', authorizedText: 'Cristina (avó), Marcelo (avô), Aline (tia)' },
  { name: 'Davi Afonso Hartmann', father: '-', mother: 'Fernanda Hartmann', authorizedText: 'Diego de Vargas (padrasto), Irene da Silva Hartman (avó)' },
  { name: 'Deborah Mykaella Kuball da Silva', father: 'Jair Arruda da Silva', mother: 'Luana Kuball Pinto', authorizedText: 'Marivete Arruda da Silva (tia)' },
  { name: 'Elisa Hilgert de Avila', father: 'Jéferson de Avila Pinto', mother: 'Camila Nicole Hilgert', authorizedText: 'Lisiane (avó), Geraldo (avô), Elaine (avó), Brenda (tia), Rosane (tia)' },
  { name: 'Francisco Leal Regino', father: 'José Felipe Regino', mother: 'Luciane da Silva Leal', authorizedText: 'Poliana (tia), Tatiane (tia), Rejane (avó), Elisa (madrinha), Suzana (transporte)' },
  { name: 'Heitor Bueno do Nascimento', father: 'Adriano Oliveira do Nascimento', mother: 'Joice da Rosa Bueno do Nascimento', authorizedText: 'Juliana Bueno (tia), Neusa da Silva (tia), Orandir Bueno (avô), Marli Bueno (avó)' },
  { name: 'Helena da Rosa Amaral', father: 'Alexandre Amaral Ferreira', mother: 'Camila da Rosa da Silva', authorizedText: 'Claudete Amaral Ferreira (avó), Sônia Hielva Santos da Rosa (avó)' },
  { name: 'Helena de Lima Rodrigues', father: 'Claiton Gilberto Rodrigues dos Santos', mother: 'Daniela de Lima de Oliveira', authorizedText: 'Teresa Rodrigues dos Santos (avó), Giovana Almeida (tia), Diana de Lima de Oliveira (tia), Laura Silva (madrinha), Luis Fernando de Borba (padrinho), Cassio' },
  { name: 'Helena Emanuelly Amaral Moraes', father: 'Vanderlei Moraes', mother: 'Dioneia do Amaral dos Santos', authorizedText: 'Valquir (transporte), Laura Amaral (irmã)' },
  { name: 'Helena Rafaela do Nascimento Vieira', father: 'Cristian Rafael Vieira', mother: 'Juliana do Nascimento', authorizedText: 'Terezinha de Fátima Vieira (avó)' },
  { name: 'Joaquim Alves Ramos', father: 'Rodrigo Ramos', mother: 'Maria Eduarda Alves Macedo', authorizedText: 'Juleide (avó), Alexandre Nunes (avô)' },
  { name: 'Lívia da Silva Pereira', father: 'Yago Pedroso Pereira', mother: 'Emanueli dos Santos da Silva', authorizedText: 'Margarete (avó), Isabel (tia), Melani (madrinha), Juliana (avó), Dafne Larissa (madrinha), Pablo (namorado da mãe)' },
  { name: 'Lorenzo Kuhn Airoso', father: 'Cristiano da Silva Airoso', mother: 'Jéssica Kuhn Alves', authorizedText: 'Simone da Silva Simão (avó), Gustavo Simão (tio)' },
  { name: 'Maria Alice Costa de Oliveira', father: 'Ilisandro Dias de Oliveira', mother: 'Michele Costa da Rosa', authorizedText: null },
  { name: 'Maria Emanuelly Montero Bacher', father: 'Edenilso de Mattos Bacher', mother: 'Janine Cardoso Montero Bacher', authorizedText: 'Loreni (avó), Eva Cardoso (avó), Neida Nunes Cardoso (madrinha), Julia (irmã), Betina (vizinha)' },
  { name: 'Maurício Brito', father: 'Lindomar Lopes Brito', mother: 'Paula Helena Kranz Brito', authorizedText: 'Vilarci dos Reis (vizinho)' },
  { name: 'Nicoly Isadora de Jesus Telles', father: 'Gilmar Telles', mother: 'Sandra de Jesus Pinto', authorizedText: 'Alesandra (irmã), Cristielen (madrinha)' },
  { name: 'Olívia Bacher', father: '-', mother: 'Betina Bacher dos Santos', authorizedText: 'Rosi Bacher (avó), Fernanda Nunes (avó), Júlia Bacher (tia), Francine Nunes (tia), Gabriel Cavalcanti de Oliveira (padrasto), Dauana (madrinha), Nicole (Madrinha)' },
  { name: 'Pietro Freitas Limana', father: 'Gilmar Limana', mother: 'Scheila da Silva Freitas', authorizedText: 'Carlos (avô), Ana Cristina (tia), Leandro Silva (tio), Davi (transporte)' },
  { name: 'Sabrina de Avila Garcia', father: 'Luciano Dejalmo Garcia', mother: 'Solange Silveira de Avila', authorizedText: 'Maria Sirlei Garcia (avó), Eva da Paz (madrinha), Sérgio Silveira de Avila (tio), Cleonice Ferraz (tia), Ligia (transporte)' },
  { name: 'Sophia Isadora dos Santos Gonçalves', father: 'Elias Marcos Gonçalves', mother: 'Jóice Diele Telles dos Santos', authorizedText: 'Vanessa (tia), Fátima (avó), Maria Vanessa Gonçalves (tia), Erli Mateus Gonçalves (avô)' },
  { name: 'Thauã Huriel de Azeredo Quevedo', father: 'Lucas Quevedo de Oliveira', mother: 'Alice de Azeredo de Moura', authorizedText: null },
];

const MATERNAL_2_C_RAW: StudentRawData[] = [
  { name: 'Alice Pilger Rodriges', father: 'Evandro Rodrigues', mother: 'Paulina Pilger Rodrigues', authorizedText: 'Marli Pilger (avó)' },
  { name: 'Alice Saldanha Ferreira', father: 'Éverton Pires Ferreira da Silva', mother: 'Bibiane Machado Saldanha', authorizedText: 'Jandira (avó)' },
  { name: 'Ana Clara da Rosa de Oliveira', father: 'Cláudio Luciano de Oliveira', mother: 'Carine da Rosa', authorizedText: 'Carla (Uber), Jandira (tia)' },
  { name: 'Bryan Juan Paiva Furtado', father: 'Valdemir dos Santos Furtado', mother: 'Josimara Paiva', authorizedText: 'João Paiva (avô), Neusa (avó)' },
  { name: 'Davi Miguel da Silva de Nascimento', father: 'Rafael Fernando de Nascimento', mother: 'Cristiane da Silva', authorizedText: 'Everton (irmão)' },
  { name: 'Emanuelly da Silva Domingues', father: 'Gedeão Feitosa Domingues', mother: 'Denise dos Santos da Silva Domingues', authorizedText: 'Conceição (avó), Jéssica (tia)' },
  { name: 'Enzo Ferreira de Araujo', father: 'Vagner de Araujo', mother: 'Ana Cláudia Ferreira', authorizedText: null },
  { name: 'Éverton Fernandes', father: 'Émerson Dias Fernandes', mother: 'Gabriela Wiederkehr', authorizedText: 'Rosibel (avó), Nelton (avô), Andreia (tia)' },
  { name: 'Hailey Silveira Lemes', father: 'Wellington Lemes', mother: 'Ketlyn Luana Silveira Lemes', authorizedText: null },
  { name: 'Helena Dutra da Rosa', father: 'Sanatiel Souza da Rosa', mother: 'Jocimara de Souza Dutra da Rosa', authorizedText: 'Jossiane (tia), Cleusa (avó)' },
  { name: 'Henrique da Rosa Ziotti', father: 'Fabio Ziotti', mother: 'Fabiana da Rosa', authorizedText: 'Pâmela Rosa (tia)' },
  { name: 'Isabelly das Neves Quevedo', father: 'Jonathan dos Santos Quevedo', mother: 'Neivane Soares das Neves', authorizedText: 'Cristina (avó)' },
  { name: 'Isadora dos Santos Nagel', father: 'João Batista Nagel', mother: 'Vanessa Gomes dos Santos Nagel', authorizedText: null },
  { name: 'Jade Helena Zaions Pereira', father: 'João Paulo Pereira', mother: 'Adriele Vitória a Silva Zaions', authorizedText: 'Paulo Gilberto (avô), Maria Clarice (avó)' },
  { name: 'Júlia Araujo Jeronimo', father: 'Jéferson Golçalves Jeronimo', mother: 'Ana Cristina da Silva Araujo', authorizedText: 'Luís (avó), Ana (avó), Kelly (madrinha), Carine (tia), Edson (tio)' },
  { name: 'Kemuel Sartorio Flôres', father: 'Bernardo Flôres', mother: 'Madeline Jiliane Sartorio Flôres', authorizedText: 'Andresa dos Santos (tia), Ivo Sartorio (avô), Maria Sartorio (avó), Lauren Sartorio (tia), Susana (transporte)' },
  { name: 'Lucas Gabriel Gomes da Rosa', father: 'Ezequiel de Mattos da Rosa', mother: 'Franciele Daiana dos Reis Gomes', authorizedText: 'Mara Luísa (tia), Cleusa (avó), Gabriel (tio)' },
  { name: 'Lucas Marques dos Santos', father: 'Elias da Silva dos Santos', mother: 'Julia Marques da Rosa', authorizedText: 'Marlene Aparecida (avó), João Hilário (avô), Valquir (transporte)' },
  { name: 'Maelle Pereira Goés', father: 'Arnaldo Goés do Espírito Santo', mother: 'Raquel Cardoso Pereira', authorizedText: 'Joraci (avó), Vanete (vizinha), Yago Pereira da Silva (irmão)' },
  { name: 'Magnus Skalski', father: 'Paulo José Skalski', mother: 'Angélica Raquel Pereira Skalski', authorizedText: 'Irma (tia)' },
  { name: 'Malí de Oliveira Alves', father: 'Laon Rodrigues Alves', mother: 'Anelise de Oliveira', authorizedText: 'Clair (avó), Ana Marilda (avó), José Manoel (avô), Milene (tia), Camila (tia)' },
  { name: 'Maria Emanuelly Cristini Marques', father: '-', mother: 'Natasha Cristini Marques', authorizedText: 'Tânia (bisavó)' },
  { name: 'Maria Lucia Nunes da Rosa', father: 'Jociel Júnior da Rosa', mother: 'Aline Cristina Nunes da Rosa', authorizedText: 'Maria Cristina (avó), Larissa (tia)' },
  { name: 'Mateus Henrique Santos Quevedo Machado', father: 'Anderson César dos Santos Machado', mother: 'Mariane Santos Quevedo', authorizedText: 'Marlete (avó), Marinês (madrinha), Cassiane (tia)' },
  { name: 'Miguel Gustafson Von Mühlen', father: 'Leonardo Von Mühlen', mother: 'Ana Paula Ferreira Gustafson', authorizedText: 'Sônia (babá)' },
  { name: 'Miguel Henrique de Lima da Silva', father: 'Manoel da Silva', mother: 'Andreia de Lima Bizarro', authorizedText: 'Maria Luísa (avó), Jenifer (irmã), Bruno (irmão), Joice (irmã)' },
  { name: 'Pérola Yasmin de Oliveira da Silva', father: 'Jéferson Augusto dos Santos da Silva', mother: 'Silvana da Silva de Oliveira', authorizedText: 'Beatriz (tia), Miguel (avô)' },
  { name: 'Pietro Araujo Zarembski', father: 'Eduardo Zarembski Braga', mother: 'Roselaine Araujo do Nascimento', authorizedText: 'Ruth (avó), Filomena (avó), Juliana (tia), Felipe (tio), Diéssica, Rosane (tia), Jésum (tio), Alex (tio)' },
  { name: 'Ryan Assis da Silva', father: 'Jéferson Jerônimo Assis da Silva', mother: 'Gislaine Bilhan', authorizedText: 'Jerônimo (avô), Cleusa (avó), Vera (avó), Sandro (avô)' },
  { name: 'Saori Seixas de Vargas', father: 'Mauricio Severo de Vargas', mother: 'Katleen Seixas de Vargas', authorizedText: 'Jorge (avô), Rejane (avó), Letícia (avó), Alice (tia), Diego (padrasto), Lucas (tio)' },
  { name: 'Taylor Gael Moraes da Silva', father: 'Joel Bueno da Silva', mother: 'Simone Moraes Souza', authorizedText: 'Pedro (avô), Eliseu (padrasto)' },
  { name: 'Valentina Gonçalves Schuh', father: 'Anderson Schuh', mother: 'Ludinara Aparecida Gonçalves Noguete', authorizedText: 'Jossani (avó)' },
  { name: 'Vicente de Oliveira Mayer', father: 'Lucas Guerin Mayer', mother: 'Ana Paula da Fonseca de Oliveira', authorizedText: 'Maria Celoi (avó), Suzana (transporte)' },
];

const getShiftForClass = (className: string): 'I' | 'M' | 'T' => {
    if (className === 'Maternal 1') return 'I';
    if (className.endsWith(' A')) return 'M';
    if (className.endsWith(' B') || className.endsWith(' C')) return 'T';
    return 'I'; // Default case
};

export const SCHOOL_DATA: SchoolClass[] = [
  { name: 'Maternal 1', students: processStudentData(MATERNAL_1_RAW, getShiftForClass('Maternal 1')) },
  { name: 'Maternal 2 A', students: processStudentData(MATERNAL_2_A_RAW, getShiftForClass('Maternal 2 A')) },
  { name: 'Maternal 2 B', students: processStudentData(MATERNAL_2_B_RAW, getShiftForClass('Maternal 2 B')) },
  { name: 'Maternal 2 C', students: processStudentData(MATERNAL_2_C_RAW, getShiftForClass('Maternal 2 C')) },
  { name: 'Jardim 1 A', students: processStudentData(JARDIM_1_A_RAW, getShiftForClass('Jardim 1 A')) },
  { name: 'Jardim 1 B', students: processStudentData(JARDIM_1_B_RAW, getShiftForClass('Jardim 1 B')) },
  { name: 'Jardim 1 C', students: processStudentData(JARDIM_1_C_RAW, getShiftForClass('Jardim 1 C')) },
  { name: 'Jardim 2 A', students: processStudentData(JARDIM_2_A_RAW, getShiftForClass('Jardim 2 A')) },
  { name: 'Jardim 2 B', students: processStudentData(JARDIM_2_B_RAW, getShiftForClass('Jardim 2 B')) },
  { name: 'Jardim 2 C', students: processStudentData(JARDIM_2_C_RAW, getShiftForClass('Jardim 2 C')) },
];