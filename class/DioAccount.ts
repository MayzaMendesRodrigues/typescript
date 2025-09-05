export abstract class DioAccount {
  private name: string; //ptopiedade
  private readonly accountNumber: number;
  balance: number = 0;
  private status: boolean = true;

  constructor(name: string, accountNumber: number) {
    this.name = name;
    this.accountNumber = accountNumber;
  }

  setName = (name: string): void => {
    this.name = name;
    console.log("Nome alterado com sucesso!");
  };

  getName = (): string => {
    return this.name;
  };

  deposit = (depositValue: number): void => {
    if (this.validateStatus()) {
       this.balance += depositValue;
      console.log("Voce depositou:", depositValue, "E o balance:", this.balance);
    }
  };

  withdraw = (): void => {
    console.log("Voce sacou");
  };

  getBalance = (): void => {
    console.log(this.balance);
  };

  private validateStatus = (): boolean => {
    if (this.status) {
      return this.status;
    }

    throw new Error("Conta inválida");
  };
}
