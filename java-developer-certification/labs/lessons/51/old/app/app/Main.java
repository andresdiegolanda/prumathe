package app;

import util.Old;

public class Main {
  public static void main(String[] args) {
    System.out.println(new Old().greet());
    System.out.println(Old.class.getModule().getDescriptor().isAutomatic());
  }
}
