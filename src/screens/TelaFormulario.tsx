import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TelaFormulario({ navigation, route }: any) {
  const { setGastos } = route.params;
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [erro, setErro] = useState('');

  const salvarGasto = () => {
    const valorNum = parseFloat(valor.replace(',', '.'));

    if (descricao.trim() === '' || isNaN(valorNum) || valorNum <= 0) {
      setErro('Preencha a descrição e um valor maior que zero!');
      return;
    }

    const novoGasto = {
      id: Math.random().toString(),
      descricao,
      valor: valorNum,
    };

    setGastos((prev: any[]) => [...prev, novoGasto]);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>O que você comprou?</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Almoço"
          value={descricao}
          onChangeText={(t) => {setDescricao(t); setErro('');}}
        />

        <Text style={styles.label}>Quanto custou?</Text>
        <TextInput
          style={styles.input}
          placeholder="0.00"
          keyboardType="numeric"
          value={valor}
          onChangeText={(v) => {setValor(v); setErro('');}}
        />

        {erro ? <Text style={styles.txtErro}>{erro}</Text> : null}

        <TouchableOpacity style={styles.btnSalvar} onPress={salvarGasto}>
          <Text style={styles.btnSalvarTexto}>Confirmar Gasto</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  form: { padding: 20, justifyContent: 'center', flex: 1 },
  label: { fontSize: 16, marginBottom: 5, color: '#333' },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  btnSalvar: { backgroundColor: '#6200ee', padding: 18, borderRadius: 8, alignItems: 'center' },
  btnSalvarTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  txtErro: { color: '#ff5252', marginBottom: 15, textAlign: 'center', fontWeight: '500' },
});