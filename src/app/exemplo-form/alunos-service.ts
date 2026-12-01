import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { AlunoRequest } from './aluno-request';
import { AlunoResponse } from './aluno-response';

@Service()
export class AlunosService {

    private readonly httpClient = inject(HttpClient);

    private readonly urlApi = 'http://localhost:8080/alunos';

    cadastrarAluno(aluno: AlunoRequest) {
        return this.httpClient.post(this.urlApi, aluno);
    }

    readonly alunosDetails = httpResource<AlunoResponse[]>(
        () => this.urlApi,
        { defaultValue: [] }
    )

}
