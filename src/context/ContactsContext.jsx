import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

const ContactsContext = createContext(null);

const API_URL = "http://localhost:3001/contacts";

const initialState = {
  contacts: [],
  loading: true,
  error: null,
};

function contactsReducer(state, action) {
  switch (action.type) {
    case "SET_CONTACTS":
      return {
        ...state,
        contacts: action.payload,
        loading: false,
      };

    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
      };

    case "UPDATE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id ? action.payload : contact,
        ),
      };

    case "DELETE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => contact.id !== action.payload,
        ),
      };

    case "DELETE_MULTIPLE":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => !action.payload.includes(contact.id),
        ),
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
}

export function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(contactsReducer, initialState);

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    async function fetchContacts() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("دریافت مخاطبین ناموفق بود");
        }

        const data = await response.json();

        dispatch({
          type: "SET_CONTACTS",
          payload: data,
        });
      } catch (error) {
        dispatch({
          type: "SET_ERROR",
          payload: error.message,
        });
      }
    }

    fetchContacts();
  }, []);

  async function addContact(contact) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contact),
    });

    if (!response.ok) {
      throw new Error("افزودن مخاطب ناموفق بود");
    }

    const newContact = await response.json();

    dispatch({
      type: "ADD_CONTACT",
      payload: newContact,
    });
  }

  async function updateContact(contact) {
    const response = await fetch(`${API_URL}/${contact.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contact),
    });

    if (!response.ok) {
      throw new Error("ویرایش مخاطب ناموفق بود");
    }

    const updatedContact = await response.json();

    dispatch({
      type: "UPDATE_CONTACT",
      payload: updatedContact,
    });
  }

  async function deleteContact(id) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("حذف مخاطب ناموفق بود");
    }

    dispatch({
      type: "DELETE_CONTACT",
      payload: id,
    });
  }

  async function deleteMultipleContacts(ids) {
    await Promise.all(
      ids.map(async (id) => {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error("حذف گروهی مخاطبین ناموفق بود");
        }
      }),
    );

    dispatch({
      type: "DELETE_MULTIPLE",
      payload: ids,
    });
  }

  const value = {
    contacts: state.contacts,
    loading: state.loading,
    error: state.error,
    searchText,
    setSearchText,
    addContact,
    updateContact,
    deleteContact,
    deleteMultipleContacts,
  };

  return (
    <ContactsContext.Provider value={value}>
      {children}
    </ContactsContext.Provider>
  );
}

export function useContactsContext() {
  const context = useContext(ContactsContext);

  if (!context) {
    throw new Error(
      "useContactsContext باید داخل ContactsProvider استفاده شود",
    );
  }

  return context;
}
