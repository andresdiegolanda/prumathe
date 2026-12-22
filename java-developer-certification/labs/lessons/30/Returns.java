public class Returns {
  public static void main(String[] args) {
    System.out.println(value());
    System.out.println(object().pages);
    System.out.println(both());
  }

  static int value() {
    int days = 21;
    try {
      return days;
    } finally {
      days = 0;
    }
  }

  static Book object() {
    Book book = new Book();
    try {
      return book;
    } finally {
      book.pages = 0;
    }
  }

  static int both() {
    try {
      return 21;
    } finally {
      return 14;
    }
  }
}

class Book {
  int pages = 310;
}
