export const ptBR = {
    locale: 'pt-BR',
    currency: 'BRL',
    common: {
        appName: 'Planej.ai',
        simulate: 'Simular',
        history: 'Histórico',
        new: "Novo",
        back: "Voltar",
        next: "Próximo",
        remove: "Excluir",
        clearHistory: "Limpar histórico",
        darkMode: "Escuro",
        lightMode: "Claro",
        months: "Meses",
    },
    hero: {
        title: "Vamos simular o seu futuro financeiro",
        description: "Responda algumas perguntas para obter insights financeiros personalizados.",
    },
    progress: {
        step: "Etapa {current} de {total}",
    },
    form: {
        generateSimulation: "Gerar simulação",
        income: {
            title: "Renda mensal bruta",
            question: "Quanto é depositado na sua conta todo mês (total de todas as fontes)?",
            placeholder: "Ex R$ 1.600,00",
            },
            expenses: {
                title: "Despesas fixas",
                question: "Quanto você gasta mensalmente com custos fixos (aluguel, contas, etc)?",
                placeholder: "Ex R$ 1.000,00",
            },
            debts: {
                title: "Dívidas / parcelas",
                question: "Você possui alguma obrigação mensal de parcelas ou empréstimos?",
                placeholder: "Ex R$ 500,00",
            },
            goalName: {
                title: "Nome da meta",
                question: "Qual meta você deseja alcançar?",
                placeholder: "Ex Viagem para o Japão",
            },
            goalAmount: {
                title: "Valor da meta",
                question: "Quanto custa alcançar esta meta?",
                placeholder: "Ex R$ 15.000,00",
            },
            goalDeadline: {
                title: "Prazo da meta",
                question: "Em quantos meses você pretende alcançar esta meta?",
                placeholder: "Ex 12",
            },
            validation: {
                required: "Informe um valor.",
                positiveAmount: "Informe um valor maior que zero.",
                deadline: "Informe um número inteiro de 1 a 120 meses.",
            },
        },
        result: {
            eyebrow: "Resultado da simulação",
            noSimulationTitle: "Simulação não encontrada",
            noSimulationDescription: "Complete o formulário antes de abrir a página de resultados.",
            startSimulation: "Iniciar uma simulação",
            target: "Meta",
            availableMonthly: "Disponível mensalmente",
            suggestedMonthlySavings: "Sugestão de poupança mensal",
            goalAmount: "Valor da meta",
            needsAdjustmentTitle: "Esta meta precisa de um ajuste.",
            needsAdjustmentDescription: "O valor da meta ou o prazo não são compatíveis com a sua situação financeira atual. Considere ajustar o valor da meta ou o prazo para torná-la mais realista.",
            estimatedTime: "Tempo estimado",
            reachEarlier: "Você pode alcançar esta meta {months} meses antes do prazo.",
            reachLater: "Aumente a poupança mensal em {amount} para cumprir o prazo.",
            onSchedule: "Você pode alcançar esta meta exatamente no prazo.",
            insufficientSavings: "O valor disponível mensalmente não é suficiente para atingir o prazo da meta.",
            newSimulation: "Nova simulação",
            viewHistory: "Ver histórico",
        },
        history: {
            eyebrow: "Suas simulações",
            title: "Histórico",
            noSimulationsTitle: "Nenhuma simulação encontrada",
            noSimulationsDescription: "Complete uma simulação e ela aparecerá aqui automaticamente.",
            clearHistory: "Limpar histórico",
            goal: "Meta",
            availableMonthly: "Disponível mensalmente",
            remove: "Excluir",
        },
} as const 

export type Translation = typeof ptBR







