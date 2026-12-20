import React from 'react';
import { IService } from '../../@types/IService';
import './styles.scss';

interface ServiceCardProps {
  service: IService;
  onEdit: (service: IService) => void;
  onDelete: (service: IService) => void;
  onRelease: (service: IService) => void;
}

const formatDay = (date: string) =>
  new Date(date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  });

export const ServiceCard = ({
  service,
  onEdit,
  onDelete,
  onRelease,
}: ServiceCardProps) => {
  const delivered = service.situacao === 'entregue';

  return (
    <fieldset className="service-card">
      <legend>{service.os}</legend>

      <div className="service-card__line">
        <div className="service-card__client">
          <span className="service-card__label">Cliente</span>
          <strong className="service-card__name" title={service.nome}>
            {service.nome}
          </strong>
          <span className="service-card__lens" title={service.lente}>
            {service.lente}
          </span>
        </div>

        <div>
          <span className="service-card__label">Lab</span>
          {service.laboratorio}
        </div>

        <div>
          <span className="service-card__label">Ida</span>
          {formatDay(service.createdAt)}
        </div>

        <div>
          <span className="service-card__label">Volta</span>
          {formatDay(service.dataEntrega)}
        </div>

        <div className="service-card__status">
          <span className="service-card__label">Situação</span>
          <span
            className={`service-card__badge service-card__badge--${
              delivered ? 'delivered' : 'pending'
            }`}
          >
            {delivered ? 'Entregue' : 'Pendente'}
          </span>
        </div>

        <div className="service-card__actions">
          <button
            type="button"
            className="service-card__btn service-card__btn--edit"
            aria-label={`Editar serviço ${service.os}`}
            onClick={() => onEdit(service)}
          >
            <i className="fa-solid fa-pen" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="service-card__btn service-card__btn--delete"
            aria-label={`Excluir serviço ${service.os}`}
            onClick={() => onDelete(service)}
          >
            <i className="fa-solid fa-trash" aria-hidden="true" />
          </button>

          {delivered ? (
            <span className="service-card__spacer" />
          ) : (
            <button
              type="button"
              className="service-card__btn service-card__btn--release"
              aria-label={`Liberar serviço ${service.os} e avisar o cliente`}
              onClick={() => onRelease(service)}
            >
              <i className="fa-regular fa-circle-check" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </fieldset>
  );
};
