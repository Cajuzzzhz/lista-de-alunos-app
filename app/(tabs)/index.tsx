import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, ActivityIndicator, Keyboard } from 'react-native';
import { db } from '../../firebaseConfig';
import { ref, onValue, push } from 'firebase/database';

interface Aluno {
  id: string;
  nome: string;
  curso: string;
}

export default function TabOneScreen() {
  const [nome, setNome] = useState<string>('');
  const [curso, setCurso] = useState<string>('');
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const alunosRef = ref(db, 'alunos/');

    const unsubscribe = onValue(alunosRef, (snapshot) => {
      const data = snapshot.val();
    
      const alunosData: Aluno[] = data 
        ? Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          })) 
        : [];
        
      setAlunos(alunosData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const adicionarAluno = async () => {
    if (nome.trim() === '' || curso.trim() === '') {
      alert('Por favor, preencha todos os campos.');
      return;
    }
    try {
      const alunosRef = ref(db, 'alunos/');
      
      await push(alunosRef, {
        nome: nome,
        curso: curso,
      });

      setNome('');
      setCurso('');
      Keyboard.dismiss();
    } catch (error) {
      console.error("Erro ao adicionar aluno: ", error);
      alert("Ocorreu um erro ao adicionar o aluno.");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Alunos</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome do Aluno"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Curso"
        value={curso}
        onChangeText={setCurso}
      />
      <Button title="Adicionar Aluno" onPress={adicionarAluno} />

      <Text style={styles.listTitle}>Lista de Alunos</Text>
      <FlatList
        data={alunos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.alunoItem}>
            <Text style={styles.alunoNome}>{item.nome}</Text>
            <Text>{item.curso}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 45,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
  },
  alunoItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#f9f9f9',
  },
  alunoNome: {
    fontWeight: 'bold',
  },
});