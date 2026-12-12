#include <stdio.h>

// Contadores das operações realizadas
int comparacoes = 0;
int movimentacoes = 0;

void recursiveInsertionSort(int vetor[], int n)
{
    // Caso base
    if (n <= 1)
    {
        return;
    }

    // Diminui a quantidade de elementos considerados
    recursiveInsertionSort(vetor, n - 1);

    // Guarda o elemento que será inserido
    int chave = vetor[n - 1];

    // Começa pelo elemento anterior à chave
    int j = n - 2;

    // Procura a posição correta da chave
    while (j >= 0 && vetor[j] > chave)
    {
        comparacoes++;

        // Move o elemento maior para a direita
        vetor[j + 1] = vetor[j];
        movimentacoes++;

        // Anda uma posição para trás
        j--;
    }

    // Coloca a chave na posição correta
    vetor[j + 1] = chave;
    movimentacoes++;
}

int main()
{
    int vetor[] = {5, 2, 9, 1, 6};
    int n = 5;

    // Mostra antes da ordenação
    printf("Antes da ordenacao:\n");

    for (int i = 0; i < n; i++)
    {
        printf("%d ", vetor[i]);
    }

    // Ordenação recursiva
    recursiveInsertionSort(vetor, n);

    // Mostra depois da ordenação
    printf("\nDepois da ordenacao:\n");

    for (int i = 0; i < n; i++)
    {
        printf("%d ", vetor[i]);
    }

    // Mostra os contadores
    printf("\nComparacoes: %d\n", comparacoes);
    printf("Movimentacoes: %d\n", movimentacoes);

    return 0;
}