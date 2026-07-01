import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {Button, Text} from 'react-native-paper';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {TextInput} from 'react-native-paper';
import {useAppDispatch} from '../redux/hooks';
import {addExpense, updateExpense} from '../redux/slices/expenseSlice';
import {EXPENSE_CATEGORIES, PAYMENT_MODES} from '../utils/constants';
import {toISODate} from '../utils/date';
import {parseAmount} from '../utils/currency';
import {Expense, ExpenseCategory, PaymentMode} from '../models/types';
import {RootStackParamList} from '../navigation/types';

type Route = RouteProp<RootStackParamList, 'ExpenseForm'>;

const schema = Yup.object({
  date: Yup.string().required('Date is required'),
  category: Yup.string().required('Category is required'),
  description: Yup.string().required('Description is required'),
  amount: Yup.string()
    .required('Amount is required')
    .test('positive', 'Must be positive', v => parseAmount(v || '0') > 0),
  paymentMode: Yup.string().required('Payment mode is required'),
  notes: Yup.string(),
});

export const ExpenseFormScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<Route>();
  const dispatch = useAppDispatch();
  const existing = route.params?.expense;

  const initialValues = {
    date: existing?.date ?? toISODate(),
    category: (existing?.category ?? 'Food & Grocery') as ExpenseCategory,
    description: existing?.description ?? '',
    amount: existing ? String(existing.amount) : '',
    paymentMode: (existing?.paymentMode ?? 'UPI') as PaymentMode,
    notes: existing?.notes ?? '',
  };

  const handleSubmit = (values: typeof initialValues) => {
    const payload = {
      date: values.date,
      category: values.category,
      description: values.description,
      amount: parseAmount(values.amount),
      paymentMode: values.paymentMode,
      notes: values.notes || undefined,
    };

    if (existing) {
      dispatch(updateExpense({...existing, ...payload}));
    } else {
      dispatch(addExpense(payload));
    }
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="headlineSmall" style={styles.heading}>
        {existing ? 'Edit Expense' : 'Add Expense'}
      </Text>

      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}>
        {({handleChange, handleSubmit: submit, values, errors, touched, setFieldValue}) => (
          <View>
            <TextInput
              label="Date (YYYY-MM-DD)"
              value={values.date}
              onChangeText={handleChange('date')}
              mode="outlined"
              style={styles.input}
              error={touched.date && !!errors.date}
            />
            {touched.date && errors.date ? (
              <Text style={styles.error}>{errors.date}</Text>
            ) : null}

            <Text variant="labelLarge" style={styles.label}>Category</Text>
            <View style={styles.chips}>
              {EXPENSE_CATEGORIES.map(cat => (
                <Button
                  key={cat}
                  mode={values.category === cat ? 'contained' : 'outlined'}
                  compact
                  onPress={() => setFieldValue('category', cat)}
                  style={styles.chipBtn}>
                  {cat}
                </Button>
              ))}
            </View>

            <TextInput
              label="Description"
              value={values.description}
              onChangeText={handleChange('description')}
              mode="outlined"
              style={styles.input}
              error={touched.description && !!errors.description}
            />

            <TextInput
              label="Amount (₹)"
              value={values.amount}
              onChangeText={handleChange('amount')}
              mode="outlined"
              keyboardType="numeric"
              style={styles.input}
              error={touched.amount && !!errors.amount}
            />

            <Text variant="labelLarge" style={styles.label}>Payment Mode</Text>
            <View style={styles.chips}>
              {PAYMENT_MODES.map(mode => (
                <Button
                  key={mode}
                  mode={values.paymentMode === mode ? 'contained' : 'outlined'}
                  compact
                  onPress={() => setFieldValue('paymentMode', mode)}
                  style={styles.chipBtn}>
                  {mode}
                </Button>
              ))}
            </View>

            <TextInput
              label="Notes (optional)"
              value={values.notes}
              onChangeText={handleChange('notes')}
              mode="outlined"
              multiline
              style={styles.input}
            />

            <Button mode="contained" onPress={() => submit()} style={styles.submit}>
              {existing ? 'Update Expense' : 'Save Expense'}
            </Button>
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {padding: 16, paddingBottom: 40},
  heading: {fontWeight: '700', marginBottom: 20},
  input: {marginBottom: 8},
  label: {marginTop: 8, marginBottom: 8},
  chips: {flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12},
  chipBtn: {marginBottom: 4},
  submit: {marginTop: 20, paddingVertical: 4},
  error: {color: '#DC2626', fontSize: 12, marginBottom: 8},
});
