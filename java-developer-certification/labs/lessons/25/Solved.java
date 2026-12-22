public class Solved {
  public static void main(String[] args) {
    System.out.println(new Loan().days());
    System.out.println(new Gift().days());
  }
}

interface Paper {
  default int days() {
    return 21;
  }
}

interface Online {
  default int days() {
    return 7;
  }
}

class Loan implements Paper, Online {
  @Override
  public int days() {
    return Paper.super.days() + Online.super.days();
  }
}

abstract class Base {
  abstract public int days();
}

class Gift extends Base implements Online {
  @Override
  public int days() {
    return Online.super.days() * 2;
  }
}
