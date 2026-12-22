public class MustAnswer {
  public static void main(String[] args) {
    try (Quiet quiet = new Quiet()) {
      System.out.println("quiet");
    }
    try (Loud loud = new Loud()) {
      System.out.println("loud");
    }
  }
}

class Quiet implements AutoCloseable {
  public void close() {}
}

class Loud implements AutoCloseable {
  public void close() throws Exception {}
}
