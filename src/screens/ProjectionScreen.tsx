import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Text, TextInput, useTheme, Card} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {ProjectionChart} from '../charts/ProjectionChart';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {updateProjectionField} from '../redux/slices/projectionSlice';
import {formatINR} from '../utils/currency';
import {parseAmount} from '../utils/currency';
import {
  calculateSurvivalScore,
  getProjectionMilestones,
  getProjectionSeries,
  getSurvivalLabel,
} from '../utils/projections';
import {ProjectionInputs} from '../models/types';
import {getAppColors} from '../utils/theme';

const MILESTONE_AGES = [40, 50, 60, 70];

export const ProjectionScreen: React.FC = () => {
  const theme = useTheme();
  const colors = getAppColors(theme);
  const dispatch = useAppDispatch();
  const projection = useAppSelector(s => s.projection);

  const milestones = useMemo(
    () => getProjectionMilestones(projection),
    [projection],
  );
  const series = useMemo(() => getProjectionSeries(projection), [projection]);
  const score = useMemo(
    () => calculateSurvivalScore(projection),
    [projection],
  );

  const scoreColor = {
    green: colors.positive,
    yellow: colors.warning,
    red: colors.negative,
  }[score];

  const updateField = (field: keyof ProjectionInputs, value: string) => {
    dispatch(
      updateProjectionField({field, value: parseAmount(value)}),
    );
  };

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        Age 60 / 70 Projection
      </Text>

      <Card style={[styles.scoreCard, {borderColor: scoreColor}]} mode="outlined">
        <Card.Content>
          <Text variant="labelLarge">Survival Score</Text>
          <Text variant="headlineMedium" style={{color: scoreColor, fontWeight: '700', textTransform: 'uppercase'}}>
            {score}
          </Text>
          <Text variant="bodyMedium">{getSurvivalLabel(score)}</Text>
        </Card.Content>
      </Card>

      <Text variant="titleMedium" style={styles.section}>Inputs</Text>
      <TextInput
        label="Current Age"
        value={String(projection.currentAge)}
        onChangeText={v => updateField('currentAge', v)}
        mode="outlined"
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        label="Corpus (₹)"
        value={String(projection.corpus)}
        onChangeText={v => updateField('corpus', v)}
        mode="outlined"
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        label="Monthly Expense (₹)"
        value={String(projection.monthlyExpense)}
        onChangeText={v => updateField('monthlyExpense', v)}
        mode="outlined"
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        label="Expected Return (%)"
        value={String(projection.expectedReturn)}
        onChangeText={v => updateField('expectedReturn', v)}
        mode="outlined"
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        label="Inflation (%)"
        value={String(projection.inflation)}
        onChangeText={v => updateField('inflation', v)}
        mode="outlined"
        keyboardType="numeric"
        style={styles.input}
      />

      <Text variant="titleMedium" style={styles.section}>Milestones</Text>
      {MILESTONE_AGES.filter(a => a >= projection.currentAge).map(age => {
        const milestone = milestones.find(m => m.age === age);
        return (
          <View
            key={age}
            style={[styles.milestone, {backgroundColor: theme.colors.surface}]}>
            <Text variant="titleMedium" style={{fontWeight: '600'}}>
              Age {age}
            </Text>
            <Text variant="titleMedium" style={{color: theme.colors.primary, fontWeight: '700'}}>
              {formatINR(milestone?.corpus ?? 0, true)}
            </Text>
          </View>
        );
      })}

      <ProjectionChart data={series} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 16},
  scoreCard: {marginBottom: 20, borderWidth: 2},
  section: {fontWeight: '600', marginBottom: 12, marginTop: 8},
  input: {marginBottom: 10},
  milestone: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
});
