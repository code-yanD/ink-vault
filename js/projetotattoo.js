class ProjetoTattoo{

    #nomeProjeto;
    #regiaoCorpo;
    #estilo;
    #tatuador;
    #sessoes;
    #valorInvestido;
    #historicoSessoes;

    cadastrarProjeto(nomeProjeto, regiaoCorpo, estilo, tatuador,
                     data, valorInvestido, observacao, duracao){

        this.#nomeProjeto = nomeProjeto;
        this.#regiaoCorpo = regiaoCorpo;
        this.#estilo = estilo;
        this.#tatuador = tatuador;

        this.#sessoes = 1;
        this.#valorInvestido = valorInvestido;

        this.#historicoSessoes = [

            {
                data: data,
                valor: valorInvestido,
                observacao: observacao,
                duracao: duracao
            }

        ];

        sessionStorage.setItem("nomeProjeto", this.#nomeProjeto);
        sessionStorage.setItem("regiaoCorpo", this.#regiaoCorpo);
        sessionStorage.setItem("estilo", this.#estilo);
        sessionStorage.setItem("tatuador", this.#tatuador);
        sessionStorage.setItem("sessoes", this.#sessoes);
        sessionStorage.setItem("valorInvestido", this.#valorInvestido);
        sessionStorage.setItem(
            "historicoSessoes",
            JSON.stringify(this.#historicoSessoes)
        );

    }

    coletarDados(){

        this.#nomeProjeto = sessionStorage.getItem("nomeProjeto");
        this.#regiaoCorpo = sessionStorage.getItem("regiaoCorpo");
        this.#estilo = sessionStorage.getItem("estilo");
        this.#tatuador = sessionStorage.getItem("tatuador");

        this.#sessoes = Number(sessionStorage.getItem("sessoes"));
        this.#valorInvestido = Number(sessionStorage.getItem("valorInvestido"));

        this.#historicoSessoes =
            JSON.parse(sessionStorage.getItem("historicoSessoes")) || [];

    }

    adicionarSessao(valor, data, observacao, duracao){

        this.coletarDados();

        if(valor <= 0){
            return false;
        }

        this.#historicoSessoes.push({

            data: data,
            valor: valor,
            observacao: observacao,
            duracao: duracao

        });

        this.#sessoes = this.#historicoSessoes.length;

        this.#valorInvestido += valor;

        sessionStorage.setItem("sessoes", this.#sessoes);
        sessionStorage.setItem("valorInvestido", this.#valorInvestido);

        sessionStorage.setItem(
            "historicoSessoes",
            JSON.stringify(this.#historicoSessoes)
        );

        return true;

    }

    removerSessao(numeroSessao){

        this.coletarDados();

        if(
            numeroSessao < 1 ||
            numeroSessao > this.#historicoSessoes.length
        ){
            return false;
        }

        this.#historicoSessoes.splice(numeroSessao - 1,1);

        this.#sessoes = this.#historicoSessoes.length;

        this.#valorInvestido = 0;

        for(let i=0;i<this.#historicoSessoes.length;i++){

            this.#valorInvestido +=
                this.#historicoSessoes[i].valor;

        }

        sessionStorage.setItem("sessoes", this.#sessoes);

        sessionStorage.setItem(
            "valorInvestido",
            this.#valorInvestido
        );

        sessionStorage.setItem(
            "historicoSessoes",
            JSON.stringify(this.#historicoSessoes)
        );

        return true;

    }

    getDados(){

        return{

            nomeProjeto: this.#nomeProjeto,
            regiaoCorpo: this.#regiaoCorpo,
            estilo: this.#estilo,
            tatuador: this.#tatuador,

            sessoes: this.#sessoes,
            valorInvestido: this.#valorInvestido,

            historicoSessoes: this.#historicoSessoes

        };

    }

}