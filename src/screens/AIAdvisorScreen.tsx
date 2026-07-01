import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Card, Text, Chip, useTheme} from 'react-native-paper';
import {ScreenContainer} from '../components/ScreenContainer';
import {ScoreGauge} from '../components/ScoreGauge';
import {useAppSelector} from '../redux/hooks';
import {analyzeFinances} from '../services/aiAdvisorService';
import {AIRecommendation} from '../models/types';

const priorityColor = (p: AIRecommendation['priority']) => {
  switch (p) {
    case 'high':
      return '#DC2626';
    case 'medium':
      return '#D97706';
    case 'low':
      return '#16A34A';
  }
};

export const AIAdvisorScreen: React.FC = () => {
  const theme = useTheme();
  const state = useAppSelector(s => s);
  const analysis = useMemo(() => analyzeFinances(state), [state]);

  return (
    <ScreenContainer>
      <Text variant="headlineSmall" style={styles.heading}>
        AI Financial Advisor
      </Text>
      <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant, marginBottom: 16}}>
        Rule-based analysis of your financial health
      </Text>

      <View style={styles.scores}>
        <ScoreGauge label="Survival" score={analysis.survivalScore} />
        <ScoreGauge label="Health" score={analysis.financialHealthScore} />
        <ScoreGauge label="Retirement" score={analysis.retirementReadinessScore} />
      </View>

      <Card style={styles.card} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={{fontWeight: '600'}}>Insights</Text>
          {analysis.insights.map((insight, i) => (
            <Text key={i} variant="bodyMedium" style={styles.insight}>
              • {insight}
            </Text>
          ))}
          <Text variant="bodySmall" style={{marginTop: 8, color: theme.colors.onSurfaceVariant}}>
            Savings Rate: {analysis.savingsRate.toFixed(1)}%
          </Text>
        </Card.Content>
      </Card>

      <Text variant="titleMedium" style={styles.section}>
        Recommendations ({analysis.recommendations.length})
      </Text>
      {analysis.recommendations.map(rec => (
        <Card key={rec.id} style={styles.recCard} mode="outlined">
          <Card.Content>
            <View style={styles.recHeader}>
              <Text variant="titleSmall" style={{fontWeight: '600', flex: 1}}>
                {rec.title}
              </Text>
              <Chip compact textStyle={{fontSize: 10}} style={{backgroundColor: priorityColor(rec.priority) + '22'}}>
                {rec.priority}
              </Chip>
            </View>
            <Text variant="bodySmall" style={{color: theme.colors.onSurfaceVariant, marginTop: 4}}>
              {rec.description}
            </Text>
          </Card.Content>
        </Card>
      ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heading: {fontWeight: '700', marginBottom: 4},
  scores: {flexDirection: 'row', gap: 8, marginBottom: 16},
  card: {marginBottom: 16},
  insight: {marginTop: 6},
  section: {fontWeight: '600', marginBottom: 12},
  recCard: {marginBottom: 8},
  recHeader: {flexDirection: 'row', alignItems: 'center', gap: 8},
});
