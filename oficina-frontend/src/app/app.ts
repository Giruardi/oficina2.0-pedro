import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VeiculoService, Veiculo } from './veiculo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  veiculos: Veiculo[] = [];
  veiculoAtual: Veiculo = this.inicializarVeiculo();
  editando = false;

  constructor(
    private veiculoService: VeiculoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.listar(); 
  }

  inicializarVeiculo(): Veiculo {
    return { id: 0, nomeCliente: '', telefone: '', nomeCarro: '', placa: '', servico: '', preco: 0 };
  }

  listar() {
    this.veiculoService.listar().subscribe({
      next: (dados) => {
        this.veiculos = dados;
        // O truque definitivo: força o Angular a pintar a tela sem depender de você digitar nada!
        setTimeout(() => {
          this.cdr.detectChanges();
        }, 0);
      },
      error: (err) => console.error('Erro ao buscar dados da API:', err)
    });
  }

  salvar() {
    if (!this.veiculoAtual.nomeCliente || !this.veiculoAtual.placa) {
      alert('⚠️ OPS! Você precisa preencher pelo menos o Nome do Cliente e a Placa para salvar.');
      return; 
    }

    if (this.editando) {
      this.veiculoService.alterar(this.veiculoAtual).subscribe({
        next: () => { 
          this.listar(); 
          this.cancelar(); 
          alert('✅ Veículo atualizado com sucesso!');
        }
      });
    } else {
      this.veiculoAtual.id = 0; 
      this.veiculoService.inserir(this.veiculoAtual).subscribe({
        next: () => { 
          this.listar(); 
          this.cancelar(); 
          alert('✅ Novo veículo cadastrado no sistema!');
        }
      });
    }
  }

  editar(veiculo: Veiculo) {
    this.veiculoAtual = { ...veiculo };
    this.editando = true;
  }

  excluir(id: number) {
    if (confirm('🚨 Tem certeza que deseja excluir este registro do banco de dados?')) {
      this.veiculoService.remover(id).subscribe({
        next: () => this.listar()
      });
    }
  }

  cancelar() {
    this.veiculoAtual = this.inicializarVeiculo();
    this.editando = false;
  }
}