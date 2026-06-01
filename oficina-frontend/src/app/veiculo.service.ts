import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Modelo de como o dado deve ser enviado para o C#
export interface Veiculo {
  id: number;
  nomeCliente: string;
  telefone: string;
  nomeCarro: string;
  placa: string;
  servico: string;
  preco: number;
}

@Injectable({
  providedIn: 'root'
})
export class VeiculoService {
  // A porta 5074 onde sua API está rodando
  private apiUrl = 'http://localhost:5074/api/veiculos';

  constructor(private http: HttpClient) { }

  listar(): Observable<Veiculo[]> {
    return this.http.get<Veiculo[]>(this.apiUrl);
  }

  inserir(veiculo: Veiculo): Observable<Veiculo> {
    return this.http.post<Veiculo>(this.apiUrl, veiculo);
  }

  alterar(veiculo: Veiculo): Observable<any> {
    return this.http.put(`${this.apiUrl}/${veiculo.id}`, veiculo);
  }

  remover(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}