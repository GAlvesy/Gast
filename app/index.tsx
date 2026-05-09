import { Stack } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

type Gasto = {
  id: string;
  descricao: string;
  valor: number;
};

export default function App() {
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [telaAtual, setTelaAtual] = useState<'lista' | 'formulario'>('lista');

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [erro, setErro] = useState('');

  const total = useMemo(() => {
    return gastos.reduce((acc, item) => acc + item.valor, 0);
  }, [gastos]);

  const salvarGasto = () => {
    const valorNum = parseFloat(valor.replace(',', '.'));

    if (descricao.trim() === '' || isNaN(valorNum) || valorNum <= 0) {
      setErro('Preencha corretamente os campos!');
      return;
    }

    const novoGasto: Gasto = {
      id: Math.random().toString(),
      descricao,
      valor: valorNum,
    };

    setGastos([...gastos, novoGasto]);
    setDescricao('');
    setValor('');
    setTelaAtual('lista');
  };

  const excluirGasto = (id: string) => {
    setGastos(gastos.filter(g => g.id !== id));
  };

  if (telaAtual === 'lista') {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Resumo Financeiro' }} />

        <View style={styles.header}>
          <Text style={styles.labelTotal}>Total gasto</Text>
          <Text style={styles.valorTotal}>R$ {total.toFixed(2)}</Text>
        </View>

        <FlatList
          data={gastos}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 140 }}
          renderItem={({ item }) => (
            <View style={styles.cardGasto}>
              <View>
                <Text style={styles.txtDesc}>{item.descricao}</Text>
                <Text style={styles.txtValor}>R$ {item.valor.toFixed(2)}</Text>
              </View>

              <TouchableOpacity onPress={() => excluirGasto(item.id)}>
                <Text style={styles.btnExcluir}>Remover</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>Nenhum gasto ainda</Text>
          }
        />

        <TouchableOpacity
          style={styles.fab}
          onPress={() => setTelaAtual('formulario')}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ===================== NOVO GASTO =====================
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Stack.Screen options={{ title: 'Novo gasto' }} />

      {/* BOTÃO VOLTAR NO TOPO DIREITO */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => setTelaAtual('lista')}>
          <Text style={styles.btnVoltar}>← Voltar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Mercado"
          value={descricao}
          onChangeText={(t) => { setDescricao(t); setErro(''); }}
        />

        <Text style={styles.label}>Valor</Text>
        <TextInput
          style={styles.input}
          placeholder="0,00"
          keyboardType="numeric"
          value={valor}
          onChangeText={(v) => { setValor(v); setErro(''); }}
        />

        {erro ? <Text style={styles.txtErro}>{erro}</Text> : null}
      </View>

      {/* BOTÃO SALVAR FIXO EMBAIXO */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.btnSalvar} onPress={salvarGasto}>
          <Text style={styles.btnSalvarTexto}>Salvar gasto</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: 50,
  },

  header: {
    backgroundColor: '#1e293b',
    margin: 15,
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
  },

  labelTotal: {
    color: '#94a3b8',
    fontSize: 14,
  },

  valorTotal: {
    color: '#22c55e',
    fontSize: 34,
    fontWeight: 'bold',
  },

  cardGasto: {
    backgroundColor: '#1e293b',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 18,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  txtDesc: {
    color: '#f1f5f9',
    fontSize: 16,
    fontWeight: '600',
  },

  txtValor: {
    color: '#38bdf8',
    marginTop: 4,
  },

  btnExcluir: {
    color: '#fb7185',
    fontWeight: 'bold',
  },

  empty: {
    textAlign: 'center',
    marginTop: 50,
    color: '#64748b',
  },

  fab: {
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    backgroundColor: '#22c55e',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },

  fabText: {
    fontSize: 36,
    color: '#fff',
  },

  // ===== NOVO GASTO LAYOUT =====

  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 20,
    backgroundColor: '#0f172a',
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },

  btnVoltar: {
    color: '#38bdf8',
    fontWeight: '600',
    fontSize: 14,
  },

  form: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  label: {
    color: '#e2e8f0',
    marginBottom: 6,
    fontSize: 15,
  },

  input: {
    backgroundColor: '#1e293b',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#334155',
  },

  btnSalvar: {
    backgroundColor: '#22c55e',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },

  btnSalvarTexto: {
    color: '#0f172a',
    fontWeight: 'bold',
    fontSize: 16,
  },

  txtErro: {
    color: '#fb7185',
    marginBottom: 10,
    textAlign: 'center',
  },
});