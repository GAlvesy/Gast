import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TelaLista({ navigation, route }: any) {
  const { gastos, setGastos } = route.params;

  const total = useMemo(() => {
    return gastos.reduce((acc: number, item: any) => acc + item.valor, 0);
  }, [gastos]);

  const excluirGasto = (id: string) => {
    setGastos((prev: any[]) => prev.filter(g => g.id !== id));
  };

  return (
    <View style={styles.container}>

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
          <Text style={styles.empty}>Nenhum gasto registrado ainda</Text>
        }
      />

      {/* BOTÃO + CENTRALIZADO */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Formulario')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

    </View>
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
    marginTop: 5,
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
});