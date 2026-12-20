import React from 'react';
import { IService } from '../../@types/IService';
import { useService } from '../../hooks/useService';
import { DeleteServiceModal } from '../ModalDelete';
import { ServiceCard } from '../ServiceCard';
import { UpdateServiceModal } from '../ModalUpdate';
import './styles.scss';

export const Table = () => {
  const { serviceList, releaseServiceById } = useService();
  const [modalConfirmShow, setModalConfirmShow] = React.useState(false);
  const [modalType, setModalType] = React.useState<'edit' | 'delete'>('edit');
  const [selectedService, setSelectedService] = React.useState({} as IService);

  const onEdit = (service: IService) => {
    setModalType('edit');
    setSelectedService(service);
    setModalConfirmShow(true);
  };

  const onDelete = (service: IService) => {
    setModalType('delete');
    setSelectedService(service);
    setModalConfirmShow(true);
  };

  const onRelease = (service: IService) => {
    releaseServiceById(service.id);
  };

  return (
    <>
      <div className="service-cards">
        {serviceList.length === 0 && (
          <p className="service-cards__empty">Nenhum serviço encontrado.</p>
        )}

        {serviceList.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onEdit={onEdit}
            onDelete={onDelete}
            onRelease={onRelease}
          />
        ))}
      </div>

      {modalType === 'edit' && (
        <UpdateServiceModal
          data={selectedService}
          setData={setSelectedService}
          setModalConfirmShow={setModalConfirmShow}
          modalConfirmShow={modalConfirmShow}
        />
      )}

      {modalType === 'delete' && (
        <DeleteServiceModal
          id={selectedService.id}
          modalConfirmShow={modalConfirmShow}
          setModalConfirmShow={setModalConfirmShow}
        />
      )}
    </>
  );
};
